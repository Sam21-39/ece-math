import { create, all, type MathNode } from 'mathjs';

const math = create(all, {});
math.import({ ln: (v: number) => Math.log(v) }, { override: false });

const CONSTS = new Set(['pi', 'e', 'i', 'E', 'PI', 'Infinity']);

// Make typed input friendlier: "ln x" stays, unicode signs become ascii.
export function clean(s: string): string {
  return s
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .trim();
}

// Split on commas that are not inside brackets, so "[[1,2],[3,4]]" stays one item.
export function splitTop(s: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = '';
  for (const ch of s) {
    if ('([{'.includes(ch)) depth++;
    if (')]}'.includes(ch)) depth--;
    if (ch === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

function symbols(node: MathNode): string[] {
  const names = new Set<string>();
  node.traverse((n: MathNode, _path: string, parent: MathNode | null) => {
    if (n.type === 'SymbolNode') {
      const name = (n as unknown as { name: string }).name;
      const isFn = parent?.type === 'FunctionNode' && (parent as unknown as { fn: MathNode }).fn === n;
      if (!isFn && !CONSTS.has(name)) names.add(name);
    }
  });
  return [...names];
}

function toNums(v: unknown): number[] | null {
  if (typeof v === 'number') return [v];
  if (v && typeof v === 'object' && 'toArray' in v) return (math.flatten((v as { toArray(): number[] }).toArray()) as number[]).map(Number);
  if (Array.isArray(v)) return (math.flatten(v as number[]) as number[]).map(Number);
  if (v && typeof v === 'object' && 're' in v) {
    const c = v as { re: number; im: number };
    return Math.abs(c.im) < 1e-9 ? [c.re] : null;
  }
  return null;
}

export function parses(s: string): boolean {
  try { splitTop(clean(s)).forEach((p) => math.parse(p)); return true; } catch { return false; }
}

function same(user: string, ans: string, upToConstant = false): boolean {
  let u: MathNode, a: MathNode;
  try { u = math.parse(clean(user)); a = math.parse(clean(ans)); } catch { return false; }
  const vars = [...new Set([...symbols(u), ...symbols(a)])];
  const cu = u.compile(), ca = a.compile();
  let offset: number[] | null = null;
  let good = 0;
  for (let t = 0; t < 12 && good < 6; t++) {
    const scope: Record<string, number> = {};
    // positive values keep log/sqrt real; spread avoids lucky coincidences
    vars.forEach((v, i) => (scope[v] = 0.37 + ((t * 1.618 + i * 0.731) % 2.2)));
    let x: number[] | null, y: number[] | null;
    try { x = toNums(cu.evaluate({ ...scope })); y = toNums(ca.evaluate({ ...scope })); } catch { return false; }
    if (!x || !y || x.length !== y.length) return false;
    if (x.some((n) => !Number.isFinite(n)) || y.some((n) => !Number.isFinite(n))) continue;
    const diff = x.map((n, i) => n - y![i]);
    if (upToConstant) {
      if (!offset) offset = diff;
      else if (diff.some((d, i) => Math.abs(d - offset![i]) > 1e-6 * Math.max(1, Math.abs(y![i])))) return false;
    } else if (diff.some((d, i) => Math.abs(d) > 1e-6 * Math.max(1, Math.abs(y![i])))) return false;
    good++;
  }
  return good >= 2;
}

// True when the typed answer matches. Comma lists are compared ignoring order.
export function equivalent(user: string, ans: string, upToConstant = false): boolean {
  const us = splitTop(clean(user)), as = splitTop(ans);
  if (us.length !== as.length || us.length === 0) return false;
  if (us.length === 1) return same(us[0], as[0], upToConstant);
  const used = new Set<number>();
  return us.every((x) => {
    const j = as.findIndex((y, k) => !used.has(k) && same(x, y, upToConstant));
    if (j < 0) return false;
    used.add(j);
    return true;
  });
}

// LaTeX preview of typed input; null when it doesn't parse yet.
export function preview(s: string): string | null {
  try {
    return splitTop(clean(s)).map((p) => math.parse(p).toTex({ parenthesis: 'auto', implicit: 'hide' })).join(',\\; ');
  } catch { return null; }
}

// Compile a plot expression in x (and slider k).
export function compileFn(expr: string): (x: number, k: number) => number {
  const c = math.parse(clean(expr)).compile();
  return (x, k) => {
    try { const v = c.evaluate({ x, k }); return typeof v === 'number' ? v : NaN; } catch { return NaN; }
  };
}

// ponytail: self-check, run with `node --experimental-strip-types lib/check.ts`
if (typeof process !== 'undefined' && process.argv?.[1]?.endsWith('check.ts')) {
  const ok = (c: boolean, m: string) => { if (!c) throw new Error(m); };
  ok(equivalent('x^2/2+sin(x)', 'sin(x) + 0.5*x^2'), 'basic');
  ok(equivalent('x^2/2 + 7', 'x^2/2', true), 'constant');
  ok(!equivalent('x^2', 'x^3'), 'wrong');
  ok(equivalent('3, 1', '1, 3'), 'set');
  ok(equivalent('[[1,2],[3,4]]', '[[1,2],[3,4]]'), 'matrix');
  ok(!equivalent('[[1,2],[3,5]]', '[[1,2],[3,4]]'), 'matrix wrong');
  ok(equivalent('ln(2)', 'log(2)'), 'ln');
  ok(equivalent('2x y', '2*x*y'), 'implicit');
  ok(equivalent('π/4', 'pi/4'), 'pi');
  console.log('check.ts ok');
}
