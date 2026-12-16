import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, MapPin, Phone, Clock, MessageCircle, Plus, ShieldPlus, Sparkles, Smile, Puzzle, Layers, Sun, Stethoscope, ClipboardList, type LucideIcon } from 'lucide-react';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource-variable/inter/wght.css';
import { clinic as c, treatments } from './clinic';
import './style.css';

const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.mapsAddress);
const waNumber = c.whatsappConfirmed && c.whatsapp ? c.whatsapp.replace(/\D/g, '') : '';
const waLink = (msg: string) => (waNumber ? 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(msg) : '');
const wa = waLink('Olá! Gostaria de agendar uma avaliação.');

const links: [string, string][] = [
  ['Tratamentos', 'tratamentos'],
  ['Atendimento', 'atendimento'],
  ['Consultório', 'consultorio'],
  ['Localização', 'localizacao'],
  ['Dúvidas', 'duvidas'],
];

const treatmentIcons: LucideIcon[] = [ShieldPlus, Sparkles, Smile, Puzzle, Layers, Sun];
const stepIcons: LucideIcon[] = [MessageCircle, Stethoscope, ClipboardList];

const steps = [
  ['Entre em contato', 'Mande uma mensagem pelo WhatsApp ou ligue para o consultório e combine o melhor dia para a sua avaliação.'],
  ['Avaliação individual', 'Na primeira consulta, a Dra. Maria Marta examina sua saúde bucal e ouve o que você espera do tratamento.'],
  ['Plano de cuidado', 'Você recebe a indicação do tratamento adequado ao seu caso, com cada etapa explicada antes de começar.'],
];

const faq: [string, string][] = [
  ['Como agendo uma consulta?', wa ? 'Pelo botão “Agendar pelo WhatsApp” ou ligando para um dos telefones do consultório.' : 'Ligando para um dos telefones do consultório.'],
  ['Em quais dias há atendimento?', c.days + '. Entre em contato para saber os horários disponíveis.'],
  ['Onde fica o consultório?', c.address + ', ' + c.city + '. O link “Como chegar” abre o endereço no Google Maps.'],
  ['Quais tratamentos são oferecidos?', treatments.map((t) => t[0]).join(', ') + '.'],
  ['Como sei qual tratamento é indicado para mim?', 'A indicação depende de uma avaliação odontológica individual. Na consulta, você conversa sobre sua saúde bucal e as opções de tratamento.'],
];

function Phones() {
  return (
    <ul className="phones">
      <li><a href={'tel:' + c.phone}><Phone size={15} aria-hidden /> {c.phoneDisplay}</a> <span>Consultório</span></li>
      <li><a href={'tel:' + c.phone2}><Phone size={15} aria-hidden /> {c.phone2Display}</a> <span>{c.phone2Label}</span></li>
    </ul>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!c.logo) return;
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.href = c.logo;
    document.head.append(icon);
    return () => icon.remove();
  }, []);

  useEffect(() => {
    if (!c.canonical) return;
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = c.canonical;
    const data = document.createElement('script');
    data.type = 'application/ld+json';
    data.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Dentist', name: c.businessName, url: c.canonical,
      address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: 'Aracati', addressRegion: 'CE', addressCountry: 'BR' },
      ...(c.phoneConfirmed ? { telephone: [c.phone, c.phone2] } : {}),
    });
    document.head.append(link, data);
    return () => { link.remove(); data.remove(); };
  }, []);

  const Cta = ({ label = 'Agendar pelo WhatsApp', variant = '' }: { label?: string; variant?: string }) =>
    wa ? (
      <a className={'btn ' + variant} href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden />{label}</a>
    ) : (
      <button className={'btn ' + variant} onClick={() => modal.current?.showModal()}><Phone size={18} aria-hidden />Ver telefones</button>
    );

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className={scrolled ? 'is-scrolled' : ''}>
        <div className="wrap bar">
          <a href="#inicio" className="brand" aria-label="Início">
            <img src={c.logo} alt="" width="44" height="44" />
            <span><strong>{c.name}</strong><small>{c.profession}</small></span>
          </a>
          <nav id="nav" className={menu ? 'open' : ''} aria-label="Navegação principal" onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
            {links.map(([l, id]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{l}</a>)}
            <span className="nav-cta"><Cta label="Agendar" /></span>
          </nav>
          <button className="menu" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker">Odontologia em Aracati, Ceará</p>
              <h1>Cuidado odontológico com atenção a cada detalhe.</h1>
              <p className="lead">Consultório da Dra. Maria Marta Andrade, cirurgiã-dentista. Avaliação individual, explicação clara de cada etapa e um atendimento sem pressa.</p>
              <div className="actions">
                <Cta variant="primary" />
                <a className="btn ghost" href={'tel:' + c.phone}><Phone size={18} aria-hidden />Ligar para o consultório</a>
              </div>
              <dl className="facts">
                <div><dt><Clock size={16} aria-hidden />Atendimento</dt><dd>{c.days}</dd></div>
                <div><dt><MapPin size={16} aria-hidden />Endereço</dt><dd>{c.address}<br />{c.city}</dd></div>
              </dl>
            </div>
            <figure className="arch" aria-hidden="true">
              <div className="arch-shape">
                <img src={c.logo} alt="" />
              </div>
              <span className="arch-line" />
            </figure>
          </div>
        </section>

        <section className="section" id="tratamentos">
          <div className="wrap">
            <div className="head">
              <h2>Tratamentos</h2>
              <p>Cada indicação é feita depois de uma avaliação individual. Toque em um tratamento para perguntar sobre ele pelo WhatsApp.</p>
            </div>
            <ul className="treatments">
              {treatments.map(([title, desc], i) => {
                const Icon = treatmentIcons[i] ?? Sparkles;
                return (
                <li key={title}>
                  <a href={waLink('Olá! Gostaria de informações sobre ' + title.toLowerCase() + '.') || '#localizacao'} target={wa ? '_blank' : undefined} rel="noopener noreferrer">
                    <span className="badge" aria-hidden><Icon size={22} strokeWidth={1.4} /></span>
                    <span className="t-body">
                      <h3>{title}</h3>
                      <p>{desc}</p>
                      <span className="ask">Perguntar sobre este tratamento <ArrowUpRight size={16} aria-hidden /></span>
                    </span>
                  </a>
                </li>
              );})}
            </ul>
          </div>
        </section>

        <section className="section tinted" id="atendimento">
          <div className="wrap">
            <div className="head">
              <h2>Como é o atendimento</h2>
              <p>Do primeiro contato ao início do tratamento, você sabe o que vai acontecer em cada passo.</p>
            </div>
            <ol className="steps">
              {steps.map(([t, d], i) => {
                const Icon = stepIcons[i];
                return (
                <li key={t}><div className="step-top"><span className="badge" aria-hidden><Icon size={22} strokeWidth={1.4} /></span><span className="step-n">{i + 1}</span></div><h3>{t}</h3><p>{d}</p></li>
              );})}
            </ol>
          </div>
        </section>

        <section className="section" id="consultorio">
          <div className="wrap about">
            <div className="statement">
              <p>A saúde bucal faz parte do seu bem-estar. Por isso, cada atendimento começa ouvindo você.</p>
              <div className="statement-sign"><strong>{c.name}</strong><span>{c.profession}{c.cro ? ', ' + c.cro : ''}</span></div>
            </div>
            <div className="about-copy">
              <h2>O consultório</h2>
              <p>No consultório da Dra. Maria Marta Andrade, o cuidado começa pela escuta: entender suas necessidades, suas dúvidas e o que você espera do tratamento.</p>
              <p>A partir daí, cada etapa é explicada com clareza, para que você decida com tranquilidade e se sinta seguro durante todo o atendimento.</p>
            </div>
          </div>
        </section>

        <section className="section tinted" id="localizacao">
          <div className="wrap location">
            <div>
              <h2>Localização e contato</h2>
              <p className="addr">{c.address}<br />{c.city}</p>
              <p className="hours"><Clock size={17} aria-hidden />{c.days}</p>
              <Phones />
              <div className="actions">
                <Cta variant="primary" />
                <a className="btn ghost" href={maps} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden />Como chegar</a>
              </div>
            </div>
            <a className="place" href={maps} target="_blank" rel="noopener noreferrer" aria-label="Abrir o endereço no Google Maps">
              <MapPin size={30} strokeWidth={1.2} aria-hidden />
              <strong>Rua Rui Barbosa, 395</strong>
              <span>Aterro, Aracati</span>
              <em>Abrir no Google Maps <ArrowUpRight size={15} aria-hidden /></em>
            </a>
          </div>
        </section>

        <section className="section" id="duvidas">
          <div className="wrap faq">
            <h2>Dúvidas frequentes</h2>
            <div>
              {faq.map(([q, a]) => (
                <details key={q}><summary>{q}<Plus size={18} aria-hidden /></summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="wrap closing-inner">
            <h2>Agende sua avaliação.</h2>
            <p>Converse com o consultório e escolha o melhor dia para você.</p>
            <Cta variant="light" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap foot">
          <div className="foot-brand"><img src={c.logo} alt="" width="56" height="56" /><div><strong>{c.name}</strong><span>{c.profession}</span>{c.cro && <span>{c.cro}</span>}</div></div>
          <div><h3>Endereço</h3><p>{c.address}<br />{c.city}<br />{c.days}</p></div>
          <div><h3>Telefones</h3><Phones /></div>
          <nav className="foot-nav" aria-label="Rodapé"><h3>Navegue</h3>{links.map(([l, id]) => <a key={id} href={'#' + id}>{l}</a>)}</nav>
        </div>
        <div className="wrap foot-bottom"><span>© {new Date().getFullYear()} {c.businessName}</span><span>{c.developerCredit}</span></div>
      </footer>

      {wa && <a className="floating" href={wa} aria-label="Conversar pelo WhatsApp" target="_blank" rel="noopener noreferrer"><MessageCircle /></a>}

      <dialog ref={modal} onClick={(e) => { if (e.target === modal.current) modal.current?.close(); }}>
        <button className="dialog-close" aria-label="Fechar" onClick={() => modal.current?.close()}><X /></button>
        <h2>Telefones do consultório</h2>
        <Phones />
      </dialog>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
