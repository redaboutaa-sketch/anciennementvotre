import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { objectFamilies } from '@/lib/catalogue';
import { services } from '@/lib/dossiers';
import maisonSuccession from '@/assets/maison-succession.png.asset.json';

type ChoiceId = 'estimation' | 'rachat' | 'succession';

const choices: { id: ChoiceId; title: string; text: string; tab: string; image: string; note: string }[] = [
  {
    id: 'estimation',
    title: 'Un objet',
    text: 'Un meuble, un bijou, un tableau ou une pièce ancienne.',
    tab: 'Connaître sa valeur',
    image: objectFamilies[1]!.image,
    note: 'Un premier avis gratuit, sans engagement de vente.',
  },
  {
    id: 'rachat',
    title: 'Plusieurs objets',
    text: 'Un lot, une collection ou plusieurs pièces à proposer.',
    tab: 'Le vendre',
    image: objectFamilies[2]!.image,
    note: 'Envoyez quelques photos pour recevoir une première réponse.',
  },
  {
    id: 'succession',
    title: 'Une maison à vider',
    text: 'Une succession, un déménagement ou un logement complet.',
    tab: 'Le vider',
    image: maisonSuccession.url,
    note: 'Nous repérons les objets de valeur avant d’organiser le débarras.',
  },
];

function AntiqueKey({ variant }: { variant: number }) {
  return (
    <svg viewBox="0 0 64 128" fill="none" aria-hidden="true">
      {variant === 0 && <>
        <circle cx="32" cy="25" r="17" />
        <circle cx="32" cy="25" r="8" />
        <path d="M32 8V2M32 42v68M32 94h15v10H32M32 108h11" />
      </>}
      {variant === 1 && <>
        <circle cx="32" cy="18" r="10" />
        <circle cx="20" cy="30" r="10" />
        <circle cx="44" cy="30" r="10" />
        <circle cx="32" cy="29" r="6" />
        <path d="M32 40v72M26 52h12M32 96h16v9H32M32 108h11" />
        <path d="M29 10l3-7 3 7" />
      </>}
      {variant === 2 && <>
        <path d="M32 3L51 23l-7 12H20l-7-12L32 3Z" />
        <path d="M27 29V19h10v10M32 36v76M25 47h14M32 96h14v11H32M32 108h9" />
      </>}
    </svg>
  );
}

export function KeyChoice() {
  const [selected, setSelected] = useState<ChoiceId | null>(null);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = choices.find((choice) => choice.id === selected) ?? choices[0]!;
  const active = current.id;

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function choose(kind: ChoiceId) {
    if (timer.current) clearTimeout(timer.current);
    if (open) {
      setSelected(kind);
      return;
    }
    setSelected(kind);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(true);
      return;
    }
    timer.current = setTimeout(() => {
      setOpen(true);
      timer.current = null;
    }, 720);
  }

  function close() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setOpen(false);
    setSelected(null);
  }

  return (
    <section className="av-section av-dark av-key-section" aria-label="Une clé, un coffret">
      <div className="av-key-copy">
        <h2>Par où <em>commencer ?</em></h2>
        <p>Prenez la clé qui correspond à ce que vous avez<br className="av-desktop" /> et glissez-la dans la serrure.</p>
        <div className={`av-key-rail${selected ? ' has-key' : ''}${open ? ' is-unlocked' : ''}`}>
          {choices.map((choice, index) => (
            <button
              type="button"
              key={choice.id}
              className={`av-key${selected === choice.id ? ' is-active' : ''}`}
              style={{ '--key-left': `${[14, 43, 72][index]}%` } as CSSProperties}
              aria-label={`Ouvrir le coffret : ${choice.title}`}
              aria-pressed={selected === choice.id}
              onClick={() => choose(choice.id)}
            >
              <AntiqueKey variant={index} />
            </button>
          ))}
          <span className="av-key-lock" aria-hidden="true"><span /></span>
        </div>
        <div className="av-key-options" role="group" aria-label="Choisissez votre situation">
          {choices.map((choice) => (
            <button
              type="button"
              key={choice.id}
              aria-label={`Choisir : ${choice.title}`}
              aria-pressed={selected === choice.id}
              onClick={() => choose(choice.id)}
            >
              <img src={choice.image} alt="" width={44} height={44} loading="lazy" />
              <strong>{choice.title}</strong>
              <span>{choice.text}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={`av-key-preview${open ? ' is-open' : ''}`} aria-live="polite">
        <div className="av-key-lid" aria-hidden="true" />
        {open && selected ? (
          <div className="av-preview-content" key={active}>
            <div className="av-preview-top">
              <div className="av-preview-tabs" role="group" aria-label="Contenu du coffret">
                {choices.map((choice) => <button type="button" key={choice.id} aria-pressed={active === choice.id} onClick={() => choose(choice.id)}>{choice.tab}</button>)}
              </div>
              <button type="button" className="av-preview-reset" onClick={close}><RotateCcw size={11} /> Revenir</button>
            </div>
            <img className="av-preview-image" src={current.image} alt="" width={402} height={250} loading="lazy" />
            <h3>{services[active].label}</h3>
            <p>{current.text} {services[active].text}</p>
            <div className="av-preview-choices" role="group" aria-label="Changer de prestation">
              {choices.map((choice) => (
                <button type="button" key={choice.id} aria-pressed={active === choice.id} onClick={() => choose(choice.id)}>
                  <img src={choice.image} alt="" width={32} height={32} loading="lazy" />
                  <span>{choice.title}</span>
                </button>
              ))}
            </div>
            <div className="av-preview-note"><CheckCircle2 size={15} /><span>{current.note}</span></div>
            <div className="av-preview-actions">
              <Link to={services[active].path} hash="demande" className="av-gold-button">Envoyer ce message <ArrowRight size={15} /></Link>
              <Link to={services[active].path}>Voir la page <ArrowRight size={15} /></Link>
            </div>
          </div>
        ) : (
          <div className="av-key-closed">
            <span>{selected ? 'La clé tourne…' : <>Le coffret s’ouvre avec<br />la bonne clé</>}</span>
          </div>
        )}
      </div>
    </section>
  );
}
