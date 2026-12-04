/** Russian plural: plural(5, 'день', 'дня', 'дней') -> 'дней'. */
export function plural(n: number, one: string, few: string, many: string) {
  const m = Math.abs(n) % 100;
  const d = m % 10;
  if (m > 10 && m < 20) return many;
  if (d > 1 && d < 5) return few;
  if (d === 1) return one;
  return many;
}
