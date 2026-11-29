// Finds translations that add a comma right after a number placeholder where the Russian key has none
// (the number token already carries the original comma), and fixes them with --fix.
import fs from 'fs';
const K = (await import('../src/content/i18n/gen_keys.js')).default;
const c = (s, t) => s.split(t).length - 1;
let n = 0;
for (const lang of ['en', 'uz']) for (const f of fs.readdirSync(new URL('../src/content/i18n/' + lang, import.meta.url)).filter((x) => x.startsWith('gen_'))) {
  const url = new URL('../src/content/i18n/' + lang + '/' + f, import.meta.url);
  const pack = (await import(url.href)).default;
  let src = fs.readFileSync(url, 'utf8');
  for (const [t, a] of Object.entries(pack)) a.forEach((tr, i) => {
    if (!tr || c(tr, '#,') <= c(K[t][i], '#,')) return;
    n++;
    if (process.argv.includes('--fix') && c(K[t][i], '#,') === 0) {
      const fixed = tr.replace(/#, /g, '# ');
      const lit = JSON.stringify(tr), alt = "'" + tr.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
      if (src.includes(lit)) src = src.replace(lit, JSON.stringify(fixed)); else if (src.includes(alt)) src = src.replace(alt, "'" + fixed.replace(/'/g, "\\'") + "'"); else console.log('not found', lang, t, i);
    } else console.log(lang, t, i, tr.slice(0, 80));
  });
  if (process.argv.includes('--fix')) fs.writeFileSync(url, src);
}
console.log('flagged', n);
