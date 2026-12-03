// Installed Content Packs, saved on the device (SQLite on the phone). Install is all-or-nothing.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { vkey } from '@/lib/variant';

import { setPacks, validatePack, type Pack } from './packs';
import { getKV, setKV } from './storage';

const KEY = vkey('content_packs_v1');
type Ctx = { packs: Pack[]; install: (text: string) => Promise<string>; remove: (id: string) => Promise<void> };
const PacksCtx = createContext<Ctx | null>(null);

export function PacksProvider({ children }: { children: ReactNode }) {
  const [packs, setList] = useState<Pack[]>([]);

  useEffect(() => {
    getKV(KEY)
      .then((raw) => {
        const list: Pack[] = raw ? JSON.parse(raw) : [];
        setPacks(list);
        setList(list);
      })
      .catch(() => {});
  }, []);

  const save = useCallback(async (list: Pack[]) => {
    await setKV(KEY, JSON.stringify(list)); // write first: if it fails, nothing changes in the app
    setPacks(list);
    setList(list);
  }, []);

  /** Returns a message for the user: success with counts, or why the pack was rejected. */
  const install = useCallback(
    async (text: string) => {
      let o: unknown;
      try {
        o = JSON.parse(text);
      } catch {
        return 'Файл повреждён или это не JSON.';
      }
      const v = validatePack(o);
      if ('error' in v) return `Пакет не загружен: ${v.error}`;
      const replaced = packs.some((p) => p.id === v.pack.id);
      try {
        await save([...packs.filter((p) => p.id !== v.pack.id), v.pack]);
      } catch {
        return 'Не удалось сохранить пакет. Проверьте свободную память.';
      }
      return `${replaced ? 'Пакет обновлён' : 'Пакет загружен'}: «${v.pack.name}», ${v.pack.questions.length} вопросов. Прогресс по старым вопросам сохранён.`;
    },
    [packs, save],
  );

  const remove = useCallback((id: string) => save(packs.filter((p) => p.id !== id)), [packs, save]);

  const value = useMemo(() => ({ packs, install, remove }), [packs, install, remove]);
  return <PacksCtx.Provider value={value}>{children}</PacksCtx.Provider>;
}

export function usePacks(): Ctx {
  const c = useContext(PacksCtx);
  if (!c) throw new Error('usePacks must be used inside PacksProvider');
  return c;
}
