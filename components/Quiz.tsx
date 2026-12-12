'use client';
import { useEffect, useRef, useState } from 'react';
import type { Question } from '@/content/types';
import { equivalent, preview } from '@/lib/check';
import Tex from './Tex';

function ExprInput({ value, onChange, onEnter, autoFocus }: { value: string; onChange: (v: string) => void; onEnter: () => void; autoFocus?: boolean }) {
  const p = value ? preview(value) : null;
  return (
    <div className="expr">
      <input
        value={value}
        autoFocus={autoFocus}
        spellCheck={false}
        placeholder="type your answer, e.g. x^2/2 + sin(x)"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onEnter(); } }}
      />
      <div className="expr-preview">{value ? (p ? <Tex text={`$${p}$`} /> : <span className="muted">keep typing…</span>) : null}</div>
    </div>
  );
}

// Grades one question. Returns score 0..1 via onDone once checked.
export function QuestionCard({ q, onDone, checked }: { q: Question; onDone: (score: number) => void; checked?: number }) {
  const [pick, setPick] = useState<number | null>(null);
  const [vals, setVals] = useState<string[]>(q.type === 'long' ? q.parts.map(() => '') : ['']);
  const [res, setRes] = useState<number[] | null>(null);
  const done = res !== null || checked !== undefined;

  function check() {
    if (done) return;
    let r: number[];
    if (q.type === 'mcq') { if (pick === null) return; r = [pick === q.answer ? 1 : 0]; }
    else if (q.type === 'short') { if (!vals[0].trim()) return; r = [equivalent(vals[0], q.answer, q.upToConstant) ? 1 : 0]; }
    else r = q.parts.map((p, i) => (equivalent(vals[i], p.answer, p.upToConstant) ? 1 : 0));
    setRes(r);
    (document.activeElement as HTMLElement | null)?.blur();
    onDone(r.reduce((a, b) => a + b, 0) / r.length);
  }
  const checkRef = useRef(check);
  checkRef.current = check;

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (q.type === 'mcq' && !done && /^[1-9]$/.test(e.key) && +e.key <= q.choices.length) setPick(+e.key - 1);
      if (e.key === 'Enter') { e.preventDefault(); checkRef.current(); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [q, done]);

  const score = res ? res.reduce((a, b) => a + b, 0) / res.length : checked;
  return (
    <div className="qcard">
      <div className="qtype">{q.type === 'mcq' ? 'Multiple choice' : q.type === 'short' ? 'Short answer' : 'Long answer'}</div>
      <Tex text={q.prompt} className="prompt" />
      {q.type === 'mcq' && (
        <ol className="choices">
          {q.choices.map((c, i) => (
            <li key={i}>
              <button
                className={['choice', pick === i && 'picked', done && res && i === q.answer && 'right', done && res && pick === i && i !== q.answer && 'wrong'].filter(Boolean).join(' ')}
                onClick={() => !done && setPick(i)}
              >
                <span className="key">{i + 1}</span><Tex text={c} />
              </button>
            </li>
          ))}
        </ol>
      )}
      {q.type === 'short' && <ExprInput autoFocus value={vals[0]} onChange={(v) => setVals([v])} onEnter={check} />}
      {q.type === 'long' && q.parts.map((p, i) => (
        <div key={i} className={'part ' + (res ? (res[i] ? 'right' : 'wrong') : '')}>
          <Tex text={`(${String.fromCharCode(97 + i)}) ` + p.prompt} />
          <ExprInput autoFocus={i === 0} value={vals[i]} onChange={(v) => setVals(vals.map((x, j) => (j === i ? v : x)))} onEnter={check} />
        </div>
      ))}
      {!done && <button className="primary" onClick={check}>Check <kbd>Enter</kbd></button>}
      {done && score !== undefined && (
        <div className={'verdict ' + (score === 1 ? 'right' : score > 0 ? 'partial' : 'wrong')}>
          {score === 1 ? 'Correct!' : score > 0 ? `Partly correct (${Math.round(score * 100)}%)` : 'Not quite.'}
          {q.type === 'short' && score < 1 && <> Expected: <Tex text={`$${preview(q.answer) ?? q.answer}$`} className="inline" /></>}
          {q.type === 'long' && score < 1 && (
            <ul>{q.parts.map((p, i) => <li key={i}>({String.fromCharCode(97 + i)}) <Tex text={`$${preview(p.answer) ?? p.answer}$`} className="inline" /></li>)}</ul>
          )}
        </div>
      )}
      {done && (
        <details className="solution" open={score !== undefined && score < 1}>
          <summary>Worked solution</summary>
          <ol>{q.solution.map((s, i) => <li key={i}><Tex text={s} /></li>)}</ol>
        </details>
      )}
    </div>
  );
}

// Runs a list of questions one at a time. Space / Right arrow moves on after checking.
export default function Quiz({ questions, results, onResult, index, setIndex }: {
  questions: Question[];
  results: Record<string, number>;
  onResult: (id: string, score: number) => void;
  index: number;
  setIndex: (i: number) => void;
}) {
  const q = questions[index];
  const answered = q && results[q.id] !== undefined;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if ((e.key === ' ' || e.key === 'ArrowRight') && answered && index < questions.length - 1) { e.preventDefault(); setIndex(index + 1); }
      if (e.key === 'ArrowLeft' && index > 0) setIndex(index - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [answered, index, questions.length, setIndex]);
  if (!q) return null;
  return (
    <div className="quiz">
      <div className="dots">
        {questions.map((x, i) => (
          <button key={x.id} title={`Question ${i + 1}`} onClick={() => setIndex(i)}
            className={['dot', i === index && 'current', results[x.id] === 1 && 'right', results[x.id] !== undefined && results[x.id] < 1 && 'wrong'].filter(Boolean).join(' ')} />
        ))}
      </div>
      <p className="muted">Question {index + 1} of {questions.length}</p>
      <QuestionCard key={q.id} q={q} checked={results[q.id]} onDone={(s) => onResult(q.id, s)} />
      <div className="nav">
        <button disabled={index === 0} onClick={() => setIndex(index - 1)}>← Back</button>
        <button disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>Next <kbd>Space</kbd></button>
      </div>
    </div>
  );
}
