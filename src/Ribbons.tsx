import { useSeen } from './motion';

// As fitas da logo: na abertura, no cartão do consultório e na chamada final.
// O contorno dourado é o mesmo do anel. Os degradês ficam num só lugar (<RibbonColors />).

export function RibbonColors() {
  return (
    <svg width="0" height="0" className="colors" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#b97a58" /><stop offset=".3" stopColor="#f8dcc6" /><stop offset=".55" stopColor="#ce8e6b" /><stop offset=".8" stopColor="#fdeee0" /><stop offset="1" stopColor="#c98863" />
        </linearGradient>
        <linearGradient id="silk" x1="0" x2="1" y1=".6" y2=".2">
          <stop offset="0" stopColor="#7d3743" /><stop offset=".45" stopColor="#a9555d" /><stop offset=".75" stopColor="#c67c79" /><stop offset="1" stopColor="#a14e58" />
        </linearGradient>
        <linearGradient id="silk-light" x1="0" x2="1">
          <stop offset="0" stopColor="#d9a39a" /><stop offset=".4" stopColor="#c0746f" /><stop offset=".75" stopColor="#93454f" /><stop offset="1" stopColor="#7d3743" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// As camadas `drawn` se desenham da esquerda para a direita quando a fita entra na tela.
// A onda com a cor da página fica parada entre elas.
export function HeroRibbons() {
  const box = { viewBox: '0 0 1600 420', preserveAspectRatio: 'xMidYMax slice' };
  return (
    <div className="ribbons" aria-hidden="true" {...useSeen<HTMLDivElement>(0.1)}>
      <svg className="drawn" {...box}>
        <path fill="url(#silk)" d="M1620 40C1450 190 1200 326 900 345 740 354 640 334 540 306c90 52 240 86 420 82 250-6 480-70 660-170Z" />
        <path className="edge" d="M1620 40C1450 190 1200 326 900 345 740 354 640 334 540 306" />
        <path className="edge thin" d="M1620 218c-180 100-410 164-660 170" />
        <path fill="url(#silk-light)" d="M1120 404C900 408 714 348 540 306 360 262 170 262-20 296v124h1140Z" />
        <path className="edge" d="M1120 404C900 408 714 348 540 306 360 262 170 262-20 296" />
      </svg>
      <svg {...box}><path className="page" d="M-20 372C200 330 420 356 640 384s520 30 980-84v140H-20Z" /></svg>
      <svg className="drawn" {...box}><path className="edge" d="M-20 372C200 330 420 356 640 384s520 30 980-84" /></svg>
    </div>
  );
}

export function CardRibbons() {
  return (
    <div className="ribbons" aria-hidden="true" {...useSeen<HTMLDivElement>()}>
      <svg className="drawn" viewBox="0 0 560 230" preserveAspectRatio="xMidYMax slice">
        <path fill="url(#silk)" d="M580 20C480 110 340 176 180 190c150 30 280 10 400-50Z" />
        <path className="edge" d="M580 20C480 110 340 176 180 190" />
        <path fill="url(#silk-light)" d="M-20 150c120 50 250 66 400 40 90-16 150-26 200-20v80H-20Z" />
        <path className="edge" d="M-20 150c120 50 250 66 400 40 90-16 150-26 200-20" />
      </svg>
    </div>
  );
}

export function ClosingRibbons() {
  const box = { viewBox: '0 0 1600 300', preserveAspectRatio: 'xMidYMin slice' };
  return (
    <div className="ribbons" aria-hidden="true" {...useSeen<HTMLDivElement>()}>
      <svg className="drawn" {...box}>
        <path fill="url(#silk)" d="M-20 60v84c280 66 620 50 900-14 300-60 520-80 740-40V20Z" />
        <path className="edge thin" d="M-20 144c280 66 620 50 900-14 300-60 520-80 740-40" />
      </svg>
      <svg {...box}><path className="page" d="M-20-10h1640v74C1340 10 1080 40 820 92 540 150 240 140-20 60Z" /></svg>
      <svg className="drawn" {...box}><path className="edge" d="M1620 64C1340 10 1080 40 820 92 540 150 240 140-20 60" /></svg>
    </div>
  );
}

/** Linha que passa pelos três números do atendimento. */
export function StepsLine() {
  return (
    <svg className="steps-line" viewBox="0 0 1160 84" preserveAspectRatio="none" aria-hidden="true">
      <path className="edge" d="M42 42C130-14 330-14 442 42s300 56 400 0 200-50 318-12" />
    </svg>
  );
}
