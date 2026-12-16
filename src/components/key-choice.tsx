import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, MessageCircle, RotateCcw } from 'lucide-react';
import { objectFamilies } from '@/lib/catalogue';
import { services, type Kind } from '@/lib/dossiers';
import maisonSuccession from '@/assets/maison-succession.png.asset.json';
import estimationPhotos from '@/assets/estimation-photos.png.asset.json';
import enlevement from '@/assets/enlevement.png.asset.json';

type ChoiceId = 'objet' | 'lot' | 'maison';
type Tip = { label: string; image: string };
type Variant = { tab: string; service: Kind; image: string; text: string; message: string; tips: Tip[] };

const image = (index: number) => objectFamilies[index]!.image;
const photoTips: Tip[] = [
  { label: 'L’objet en entier', image: image(3) },
  { label: 'Les marques, de près', image: image(5) },
  { label: 'Les éventuels défauts', image: image(1) },
];
const houseTips: Tip[] = [
  { label: 'Quelques photos des pièces', image: maisonSuccession.url },
  { label: 'L’accès : étage, ascenseur, stationnement', image: enlevement.url },
  { label: 'Ce que la famille garde', image: image(4) },
];

const choices: { id: ChoiceId; title: string; text: string; image: string; variants: Variant[] }[] = [
  {
    id: 'objet', title: 'Un objet', text: 'Un bijou, une montre, un tableau…', image: image(1),
    variants: [
      { tab: 'Connaître sa valeur', service: 'estimation', image: estimationPhotos.url, text: 'Un premier avis sur photos, sans engagement : vous décidez ensuite de vendre ou non.', message: 'Bonjour Anciennement vôtre, j’ai un objet et j’aimerais connaître sa valeur. Je vous envoie des photos.', tips: photoTips },
      { tab: 'Le vendre', service: 'rachat', image: image(2), text: 'Si l’objet nous intéresse, nous vous faisons une proposition de rachat, que vous êtes libre d’accepter ou non. Inutile de le nettoyer avant.', message: 'Bonjour Anciennement vôtre, j’ai un objet que je souhaite vendre. Je vous envoie des photos.', tips: photoTips },
    ],
  },
  {
    id: 'lot', title: 'Plusieurs objets', text: 'Un lot, un service, une collection', image: image(2),
    variants: [
      { tab: 'Les faire estimer', service: 'estimation', image: estimationPhotos.url, text: 'Un lot, un service ou une collection : nous regardons l’ensemble sur photos et vous donnons un premier avis, sans engagement.', message: 'Bonjour Anciennement vôtre, j’ai plusieurs objets et j’aimerais connaître leur valeur. Je vous envoie des photos.', tips: photoTips },
      { tab: 'Les vendre', service: 'rachat', image: image(5), text: 'Nous examinons le lot dans son ensemble et vous faisons une proposition de rachat, que vous êtes libre d’accepter ou non.', message: 'Bonjour Anciennement vôtre, j’ai plusieurs objets que je souhaite vendre. Je vous envoie des photos.', tips: photoTips },
    ],
  },
  {
    id: 'maison', title: 'Une maison à vider', text: 'Une succession, un débarras', image: maisonSuccession.url,
    variants: [
      { tab: 'Une maison à vider', service: 'succession', image: maisonSuccession.url, text: 'Nous repérons d’abord ce qui a une valeur, puis nous organisons l’enlèvement du reste. Inutile de trier avant de nous appeler.', message: 'Bonjour Anciennement vôtre, j’ai une maison à vider dans le cadre d’une succession. Pouvons-nous en parler ?', tips: houseTips },
    ],
  },
];

function AntiqueKey({ variant }: { variant: number }) {
  return (
    <svg viewBox="0 0 64 128" fill="none" aria-hidden="true">
      {variant === 0 && <circle cx="32" cy="24" r="15" />}
      {variant === 1 && <>
        <circle cx="32" cy="14" r="8" />
        <circle cx="19" cy="28" r="8" />
        <circle cx="45" cy="28" r="8" />
      </>}
      {variant === 2 && <path d="M32 6 52 22v18H12V22L32 6Zm-6 20v8h12v-8H26Z" fill="currentColor" fillRule="evenodd" strokeWidth="2" />}
      <path d="M32 40v74M32 96h14v9H32M32 110h10" />
    </svg>
  );
}

export function KeyChoice() {
  const [selected, setSelected] = useState<ChoiceId | null>(null);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const choice = choices.find((item) => item.id === selected) ?? choices[0]!;
  const variant = choice.variants[tab] ?? choice.variants[0]!;

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function choose(id: ChoiceId) {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setTab(0);
    setSelected(id);
    if (open) return;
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
    setTab(0);
  }

  return (
    <section className="av-section av-dark av-key-section" aria-label="Par où commencer ? Une clé, un coffret">
      <div className="av-key-copy">
        <h2>Par où <em>commencer ?</em></h2>
        <p>Prenez la clé qui correspond à ce que vous avez<br className="av-desktop" /> et glissez-la dans la serrure.</p>
        <div className={`av-key-rail${selected ? ' has-key' : ''}${open ? ' is-unlocked' : ''}`}>
          {choices.map((item, index) => <i key={item.id} className="av-key-hook" style={{ left: `${[14, 46, 78][index]}%` }} aria-hidden="true" />)}
          {choices.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={`av-key${selected === item.id ? ' is-active' : ''}`}
              style={{ '--key-left': `${[14, 46, 78][index]}%` } as CSSProperties}
              aria-label={`Ouvrir le coffret : ${item.title}`}
              aria-pressed={selected === item.id}
              onClick={() => choose(item.id)}
            >
              <AntiqueKey variant={index} />
            </button>
          ))}
          <span className="av-key-lock" aria-hidden="true"><span /></span>
        </div>
        <div className="av-key-options" role="group" aria-label="Choisissez votre situation">
          {choices.map((item) => (
            <button type="button" key={item.id} aria-label={`Choisir : ${item.title}`} aria-pressed={selected === item.id} onClick={() => choose(item.id)}>
              <img src={item.image} alt="" width={44} height={44} loading="lazy" />
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={`av-key-preview${open ? ' is-open' : ''}`} aria-live="polite">
        <div className="av-key-lid" aria-hidden="true" />
        {open && selected ? (
          <div className="av-preview-content" key={`${choice.id}-${tab}`}>
            <div className="av-preview-top">
              <div className="av-preview-tabs" role="group" aria-label="Ce que vous souhaitez">
                {choice.variants.map((item, index) => <button type="button" key={item.tab} aria-pressed={tab === index} onClick={() => setTab(index)}>{item.tab}</button>)}
              </div>
              <button type="button" className="av-preview-reset" onClick={close}><RotateCcw size={11} /> Refermer</button>
            </div>
            <img className="av-preview-image" src={variant.image} alt="" width={402} height={250} loading="lazy" />
            <h3>{services[variant.service].label}</h3>
            <p>{variant.text}</p>
            <ul className="av-preview-tips" aria-label="À préparer">
              {variant.tips.map((tip) => <li key={tip.label}><img src={tip.image} alt="" width={32} height={32} loading="lazy" /><span>{tip.label}</span></li>)}
            </ul>
            <div className="av-preview-message">
              <p>{variant.message}</p>
              <div className="av-preview-actions">
                <a href={`https://wa.me/33762142467?text=${encodeURIComponent(variant.message)}`} target="_blank" rel="noreferrer" className="av-gold-button"><MessageCircle size={14} /> Envoyer ce message</a>
                <Link to={services[variant.service].path}>Voir la page <ArrowRight size={14} /></Link>
              </div>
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
