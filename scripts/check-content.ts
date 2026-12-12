// Validates content: LaTeX renders, answers parse, MCQ indexes valid, ids unique, bank sizes.
// Usage: npm run check            (all)   |   npm run check -- content/chapters/matrices.ts
import katex from 'katex';
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parses } from '../lib/check.ts';

const errs: string[] = [];
function tex(where: string, s: string) {
  const parts = s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  for (const p of parts) {
    if (p.startsWith('$$')) { try { katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: true }); } catch (e) { errs.push(`${where}: ${(e as Error).message}`); } }
    else if (p.startsWith('$') && p.length > 1) { try { katex.renderToString(p.slice(1, -1), { throwOnError: true }); } catch (e) { errs.push(`${where}: ${(e as Error).message}`); } }
    else if (p.includes('$')) errs.push(`${where}: unbalanced $ in "${p.slice(0, 60)}"`);
  }
}
const ans = (w: string, a: string) => { if (!parses(a)) errs.push(`${w}: answer does not parse: ${a}`); };

const args = process.argv.slice(2);
const files = args.length ? args : readdirSync('content/chapters').filter((f) => f.endsWith('.ts')).map((f) => `content/chapters/${f}`);
const ids = new Set<string>();
for (const f of files) {
  if (f.endsWith('papers.ts')) continue;
  const ch = (await import(pathToFileURL(f).href)).default;
  const c = { mcq: 0, short: 0, long: 0 };
  ch.lessons.forEach((l: any) => l.steps.forEach((s: any, i: number) => tex(`${ch.id}/${l.id}#${i}`, s.text)));
  for (const q of ch.questions) {
    const w = `${ch.id}/${q.id}`;
    if (ids.has(q.id)) errs.push(`${w}: duplicate id`); ids.add(q.id);
    c[q.type as 'mcq']++;
    tex(w, q.prompt); q.solution.forEach((s: string) => tex(w + ' sol', s));
    if (q.type === 'mcq') { q.choices.forEach((x: string) => tex(w, x)); if (!(q.answer >= 0 && q.answer < q.choices.length)) errs.push(`${w}: bad mcq answer`); }
    if (q.type === 'short') ans(w, q.answer);
    if (q.type === 'long') q.parts.forEach((p: any) => { tex(w, p.prompt); ans(w, p.answer); });
  }
  console.log(`${ch.id}: ${ch.lessons.length} lessons, ${ch.lessons.reduce((n: number, l: any) => n + l.steps.length, 0)} steps, mcq ${c.mcq}, short ${c.short}, long ${c.long}`);
  if (c.mcq < 8 || c.short < 8 || c.long < 4) errs.push(`${ch.id}: bank too small`);
}
if (!args.length || args.some((a) => a.endsWith('papers.ts'))) {
  try {
    const papers = (await import(pathToFileURL('content/papers.ts').href)).default;
    for (const p of papers) {
      let total = 0;
      for (const s of p.sections) { tex(p.id, s.instructions); for (const q of s.questions) { tex(p.id, q.text); total += q.marks; } }
      console.log(`${p.id}: ${p.sections.length} sections, marks listed ${total}, full marks ${p.fullMarks}`);
    }
  } catch (e) { console.log('papers: ' + (e as Error).message); }
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('content ok');
