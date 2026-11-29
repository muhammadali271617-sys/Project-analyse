// Content Packs: question banks imported as JSON (for example new sets prepared by Claude).
// Data only: no code runs from a pack. Pack questions live in their own banks and never change the
// official question bank; Mock Exam and the readiness score keep using the official bank only.
//
// Format (version 1):
// { "format": "fa-pack", "version": 1, "id": "inventory-extra-1", "name": "Inventory: 40 задач",
//   "bank": "claude" | "personal" | "advanced" | "community", "lang": "ru",
//   "questions": [ { "id": "q1", "tid": "inv", "k": "mcq" | "mr" | "num", "L": 1-4,
//                    "q": "текст (можно простой HTML)", "o": ["A", "B", ...], "a": 0 | [0,2] | 1234.5,
//                    "ex": "объяснение", "h": "подсказка", "dp": 0, "unit": "$" } ] }
import { TOPICS, type Question } from './engine';

export type PackBank = 'claude' | 'personal' | 'advanced' | 'community';
export type PackQuestion = {
  id: string; tid: string; k: 'mcq' | 'mr' | 'num'; L?: number; q: string; o?: string[]; a: number | number[];
  ex?: string; h?: string; dp?: number; unit?: string;
};
export type Pack = { format: 'fa-pack'; version: 1; id: string; name: string; bank: PackBank; lang?: string; questions: PackQuestion[] };

export const BANK_NAMES: Record<PackBank, string> = {
  claude: 'Пакеты от Claude', personal: 'Личные', advanced: 'Продвинутые', community: 'Сообщество',
};

const TIDS = new Set(TOPICS.map((t) => t.id));

/** Checks the whole pack before anything is saved: an invalid pack is rejected as a whole. */
export function validatePack(o: unknown): { pack: Pack } | { error: string } {
  const p = o as Pack;
  if (!p || p.format !== 'fa-pack') return { error: 'Это не пакет вопросов (нет "format": "fa-pack").' };
  if (p.version !== 1) return { error: 'Пакет новой версии. Обновите приложение.' };
  if (!/^[a-z0-9][a-z0-9-]{1,60}$/.test(String(p.id))) return { error: 'У пакета неверный id (латиница, цифры, дефис).' };
  if (!p.name || typeof p.name !== 'string') return { error: 'У пакета нет названия.' };
  if (!(p.bank in BANK_NAMES)) return { error: 'Неизвестный банк. Допустимо: claude, personal, advanced, community.' };
  if (!Array.isArray(p.questions) || !p.questions.length) return { error: 'В пакете нет вопросов.' };
  if (p.questions.length > 5000) return { error: 'Слишком большой пакет (больше 5000 вопросов).' };
  const seen = new Set<string>();
  for (const [n, q] of p.questions.entries()) {
    const where = `Вопрос ${n + 1} (${q?.id ?? '?'})`;
    if (!q || typeof q.id !== 'string' || !q.id || q.id.includes('|')) return { error: `${where}: нет id или в нём символ «|».` };
    if (seen.has(q.id)) return { error: `${where}: id повторяется.` };
    seen.add(q.id);
    if (!TIDS.has(q.tid)) return { error: `${where}: неизвестная тема «${q.tid}».` };
    if (typeof q.q !== 'string' || q.q.length < 5) return { error: `${where}: нет текста вопроса.` };
    if (/<script|on\w+\s*=/i.test(q.q + (q.ex ?? '') + (q.o ?? []).join(''))) return { error: `${where}: недопустимый HTML.` };
    if (q.L !== undefined && ![1, 2, 3, 4].includes(q.L)) return { error: `${where}: уровень L должен быть 1–4.` };
    if (q.k === 'mcq' || q.k === 'mr') {
      if (!Array.isArray(q.o) || q.o.length < 2 || q.o.some((x) => typeof x !== 'string')) return { error: `${where}: нужно минимум 2 варианта.` };
      if (new Set(q.o.map((x) => x.trim())).size !== q.o.length) return { error: `${where}: варианты повторяются.` };
      const ans = Array.isArray(q.a) ? q.a : [q.a];
      if (q.k === 'mcq' && Array.isArray(q.a)) return { error: `${where}: у mcq ответ — один номер варианта.` };
      if (!ans.length || ans.some((x) => !Number.isInteger(x) || x < 0 || x >= q.o!.length)) return { error: `${where}: номер правильного ответа вне списка вариантов.` };
    } else if (q.k === 'num') {
      if (typeof q.a !== 'number' || !Number.isFinite(q.a)) return { error: `${where}: числовой ответ должен быть числом.` };
    } else return { error: `${where}: тип k должен быть mcq, mr или num.` };
  }
  return { pack: p };
}

// In-memory registry so pack questions resolve synchronously like engine questions.
const REG = new Map<string, Pack>();
export const setPacks = (list: Pack[]) => {
  REG.clear();
  list.forEach((p) => REG.set(p.id, p));
};

/** Pack question ids look like "<topic>|p:<pack>|<question>", so topic statistics include them. */
export const packQid = (p: Pack, q: PackQuestion) => `${q.tid}|p:${p.id}|${q.id}`;
export const isPackId = (id: string) => id.split('|')[1]?.startsWith('p:') ?? false;

export function packQuestion(id: string): Question | null {
  const [tid, pk, qid] = id.split('|');
  const p = REG.get(pk.slice(2));
  const q = p?.questions.find((x) => x.id === qid);
  if (!q) return null;
  return { id, tid, L: q.L ?? 2, i: 0, k: q.k, q: q.q, o: q.o, a: q.a, ex: q.ex, h: q.h, dp: q.dp, unit: q.unit } as Question;
}

export const packIds = (packId: string) => {
  const p = REG.get(packId);
  return p ? p.questions.map((q) => packQid(p, q)) : [];
};
