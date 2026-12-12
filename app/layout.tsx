import 'katex/dist/katex.min.css';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Maths I, step by step', description: 'Interactive first-year engineering maths: steps, graphs, exercises and daily tests.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
