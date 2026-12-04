import type { Reason } from './progress';

type Tx = (ru: string, uz: string, en: string) => string;

/** Mistake reason labels in the interface language. */
export function reasonLabel(r: Reason, tx: Tx): string {
  switch (r) {
    case 'theory': return tx('📖 Не знал теорию', '📖 Nazariyani bilmadim', '📖 Didn’t know the theory');
    case 'calc': return tx('🧮 Ошибка в расчёте', '🧮 Hisobda xato', '🧮 Calculation slip');
    case 'read': return tx('👀 Невнимательно прочитал', '👀 E’tiborsiz o‘qidim', '👀 Misread the question');
    case 'drcr': return tx('🔄 Перепутал Дт/Кт', '🔄 Dt/Kt ni adashtirdim', '🔄 Mixed up Dr/Cr');
    case 'term': return tx('🔤 Не понял термин', '🔤 Atamani tushunmadim', '🔤 Didn’t know a term');
    case 'guess': return tx('🎲 Угадывал', '🎲 Taxmin qildim', '🎲 Guessed');
  }
}
