import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Camera, CheckCircle2, Home, KeyRound, MapPin, MessageCircle, PackageOpen, ShieldCheck } from 'lucide-react';
import { AreaSection, ContactCta, ObjectGrid, ProcessSection } from '@/components/antique-sections';
import { objectFamilies } from '@/lib/catalogue';
import { services, type Kind } from '@/lib/dossiers';
import accueilObjets from '@/assets/accueil-objets.png.asset.json';
import maisonSuccession from '@/assets/maison-succession.png.asset.json';
import etalBrocante from '@/assets/etal-brocante.png.asset.json';

const choices: { id: Kind; title: string; text: string; icon: typeof Camera }[] = [
  { id: 'estimation', title: 'Un objet', text: 'Un meuble, un bijou, un tableau ou une pièce ancienne.', icon: Camera },
  { id: 'rachat', title: 'Plusieurs objets', text: 'Un lot, une collection ou plusieurs pièces à proposer.', icon: PackageOpen },
  { id: 'succession', title: 'Une maison à vider', text: 'Une succession, un déménagement ou un logement complet.', icon: Home },
];

function KeyChoice() {
  const [selected, setSelected] = useState<Kind>('estimation');
  const current = choices.find((choice) => choice.id === selected) ?? choices[0]!;
  const image = selected === 'estimation' ? objectFamilies[1]!.image : selected === 'rachat' ? objectFamilies[2]!.image : maisonSuccession.url;
  return <section className="av-section av-dark av-key-section"><div className="av-key-copy"><h2>Par où <em>commencer ?</em></h2><p>Prenez la clé qui correspond à ce que vous avez<br className="av-desktop" /> et glissez-la dans la serrure.</p><div className="av-key-line" aria-hidden="true"><KeyRound /><KeyRound /><KeyRound /></div><div className="av-key-options" role="group" aria-label="Choisissez votre situation">{choices.map((choice) => { const Icon = choice.icon; return <button type="button" key={choice.id} aria-pressed={selected === choice.id} onClick={() => setSelected(choice.id)}><Icon size={25} /><strong>{choice.title}</strong><span>{choice.text}</span></button>; })}</div></div><div className="av-key-preview"><div className="av-preview-top"><span>CONNAÎTRE SA VALEUR</span><KeyRound size={20} /></div><img src={image} alt="" width={402} height={250} loading="lazy" /><h3>{services[selected].label}</h3><p>{current.text} {services[selected].text}</p><div className="av-preview-points"><span><CheckCircle2 size={16} /> Gratuit</span><span><CheckCircle2 size={16} /> Sans engagement</span></div><div className="av-preview-actions"><Link to={services[selected].path} hash="demande" className="av-gold-button">Envoyer ma demande <ArrowRight size={15} /></Link><Link to={services[selected].path}>Découvrir <ArrowRight size={15} /></Link></div></div></section>;
}

const serviceCards: { kind: Kind; image: string; className: string }[] = [
  { kind: 'estimation', image: objectFamilies[1]!.image, className: 'dark' },
  { kind: 'rachat', image: objectFamilies[2]!.image, className: 'green' },
  { kind: 'succession', image: maisonSuccession.url, className: 'light' },
  { kind: 'brocante', image: etalBrocante.url, className: 'dark' },
];

export function HomePage() {
  return <main className="av-page"><section className="av-section av-home-hero"><div><h1>Antiquaire et brocanteur<br />à Loos, <em>près de Lille</em></h1><p>Rachat d’objets anciens, estimation gratuite et débarras de succession, à domicile dans la métropole lilloise et le Nord.</p><Link to="/estimation-gratuite" hash="demande" className="av-gold-button av-hero-button"><Camera size={17} /> Faire estimer un objet</Link></div><img src={accueilObjets.url} alt="Composition d’objets anciens, montres et porcelaines" width={630} height={675} fetchPriority="high" /></section><section className="av-trust-bar" aria-label="Nos engagements"><div><ShieldCheck /><span><strong>Estimation gratuite</strong>Sans engagement de vente</span></div><div><MessageCircle /><span><strong>Photos par WhatsApp</strong>Un premier avis à distance</span></div><div><Home /><span><strong>Déplacement à domicile</strong>Selon le secteur et les objets</span></div><div><MapPin /><span><strong>Loos et métropole lilloise</strong>Et plus largement le Nord</span></div></section><KeyChoice /><section className="av-objects-section"><h2>Les objets anciens que nous <em>rachetons</em></h2><ObjectGrid /></section><section className="av-section av-dark av-quote"><p>Chaque objet a appartenu à quelqu’un. <em>Nous prenons le temps de regarder ce qu’il est, avant de parler de ce qu’il vaut.</em></p><KeyRound aria-hidden="true" /></section><section className="av-succession"><img src={maisonSuccession.url} alt="Intérieur ancien avec meubles et luminaires" width={750} height={873} loading="lazy" /><div><h2>Vider une maison<br /><em>sans se tromper</em></h2><p>Lors d’une succession, le volume à trier est important et le temps compte. Nous repérons d’abord ce qui a une valeur, puis nous organisons l’enlèvement du reste selon le volume et l’accès au logement.</p>{[['Tri des objets', 'Repérage des objets anciens et de collection.'], ['Estimation', 'Évaluation des pièces pouvant présenter un intérêt.'], ['Débarras', 'Organisation selon le volume et les accès.']].map(([title, text], index) => <div className="av-succession-step" key={title}><span>{title}<small>{text}</small></span><b>{index + 1}</b></div>)}<Link to="/debarras-succession" className="av-green-button">Le débarras de succession <ArrowRight size={16} /></Link></div></section><ProcessSection /><AreaSection /><section className="av-services-home"><h2>Quatre services, <em>quatre choses à essayer</em></h2><div>{serviceCards.map((card) => <Link key={card.kind} to={services[card.kind].path} className={`av-service-card ${card.className}`}><img src={card.image} alt="" width={420} height={230} loading="lazy" /><span>À ESSAYER</span><h3>{services[card.kind].label}</h3><p>{services[card.kind].text}</p><ArrowRight /></Link>)}</div></section><ContactCta /></main>;
}
