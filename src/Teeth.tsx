import type { CSSProperties, ReactNode } from 'react';

// Um desenho para cada tratamento, na ordem da lista de clinic.ts.
// São traços de linha única, como o dente da logo: `line` é desenhado aos poucos, `tint` aparece depois.
const crown = 'M32 14C28 11 25 9 21 9 14 9 9 14.5 9 22c0 5 1.8 8.5 3 13 1.6 6 2 20 7.5 20 5 0 4.5-14 9-16.5 2.1-1.2 4.9-1.2 7 0C40 41 39.5 55 44.5 55 50 55 50.4 41 52 35c1.2-4.5 3-8 3-13 0-7.5-5-13-12-13-4 0-7 2-11 5Z';
const line = (d: string, order = 0) => <path key={d} className="line" pathLength={1} d={d} style={{ '--o': order } as CSSProperties} />;
const tint = (d: string) => <path key={'t' + d} className="tint" d={d} />;

const drawings: ReactNode[] = [
  // Restauração: o pedaço recuperado da coroa
  [tint('M55 22c0-7.5-5-13-12-13-2.6 0-4.8.9-7 2.3 2.3 4.7 5.4 7.1 9 9.2 2.3 3.2 5.2 5 9.5 5.2.3-1.2.5-2.4.5-3.7Z'), line(crown), line('M36 11.3c2.3 4.7 5.4 7.1 9 9.2 2.3 3.2 5.2 5 9.5 5.2', 1)],
  // Limpeza: a coroa lustrada e as bolhas
  [tint('M10 26c9 6 35 6 44 0-.5 3.2-1.3 6-2 9-11 5-29 5-40 0-.7-3-1.5-5.8-2-9Z'), line(crown), line('M10 26c9 6 35 6 44 0', 1), line('M57 44a3 3 0 1 0 .1 0M52.5 53.5a2 2 0 1 0 .1 0M60 53a1.5 1.5 0 1 0 .1 0', 1)],
  // Prótese total: a arcada inteira
  [tint('M8 46C6 24 16 9 32 9s26 15 24 37c-.3 4-3 6-6.5 6s-6-2-6.5-6c-1.2-11-4-17-11-17s-9.8 6-11 17c-.5 4-3 6-6.5 6S8.3 50 8 46Z'), line('M8 46C6 24 16 9 32 9s26 15 24 37c-.3 4-3 6-6.5 6s-6-2-6.5-6c-1.2-11-4-17-11-17s-9.8 6-11 17c-.5 4-3 6-6.5 6S8.3 50 8 46Z'), line('M32 9v20M19.5 13.5 26 31M44.5 13.5 38 31M11.5 24.5l11 12M52.5 24.5l-11 12M8 38l13 4M56 38l-13 4', 1)],
  // Prótese removível: três dentes na base e os grampos
  [tint('M7 36c7 5 43 5 50 0 2 5 1 11-4 14-12 5-30 5-42 0-5-3-6-9-4-14Z'), line('M7 36c7 5 43 5 50 0 2 5 1 11-4 14-12 5-30 5-42 0-5-3-6-9-4-14Z'), line('M13.5 15c3-1.5 6-1.5 9 0 1.5 6 1.5 14 .5 23M13.5 15c-1.5 6-1.5 14-.5 22M27.5 15c3-1.5 6-1.5 9 0 1.5 6 1.5 15 .5 24.5M27.5 15c-1.5 6-1.5 15-.5 24.5M41.5 15c3-1.5 6-1.5 9 0 1.5 6 1.5 14 .5 22M41.5 15c-1.5 6-1.5 14-.5 23'), line('M5 32c1-7 10-9 19-4M59 32c-1-7-10-9-19-4', 1)],
  // Facetas: a lâmina fina na frente do dente
  [tint('M46 8c8.5 1 14 6.8 14 14.5 0 5-1.8 8.5-3 13-.5 2-.8 4-1.1 6.5-2.5-2.5-2.6-5.5-1.9-9 .9-3.6 2-6.5 2-11C56 15.5 52.5 10.5 46 8Z'), line(crown), line('M46 8c8.5 1 14 6.8 14 14.5 0 5-1.8 8.5-3 13-.5 2-.8 4-1.1 6.5', 1)],
  // Clareamento: o dente claro e o brilho
  [tint(crown), line(crown), line('M22 16.5c.8 5 2.7 6.9 7.5 7.7-4.8.8-6.7 2.7-7.5 7.7-.8-5-2.7-6.9-7.5-7.7 4.8-.8 6.7-2.7 7.5-7.7Z', 1), line('M32 2v5M46.5 1.5 45 6M17.5 1.5 19 6M58 7l-3.5 3.5M6 7l3.5 3.5', 1)],
];

export function Tooth({ index }: { index: number }) {
  return <svg className="tooth" viewBox="0 0 64 60" aria-hidden="true">{drawings[index] ?? line(crown)}</svg>;
}
