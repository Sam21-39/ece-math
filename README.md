# Maths I, step by step

Static Next.js site for first-year engineering maths (Mathematics-I): step-by-step lessons with a live graph,
an exercise per chapter, a daily test from finished chapters, and three printable final paper exams.

- Content lives in `content/chapters/*.ts` (schema in `content/types.ts`). Exam papers in `content/papers.ts` hold questions only; answer keys are not kept in this repo.
- Progress is stored in the browser (localStorage), with an export code and a WhatsApp share.
- `npm run check` validates content (LaTeX renders, answers parse); `npm run build` makes the static export in `out/`.
