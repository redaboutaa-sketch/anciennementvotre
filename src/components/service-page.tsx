import { ClientOnly, Link, useNavigate } from '@tanstack/react-router';
import { Armchair, Camera, Coins, Frame, Gem, KeyRound, Search, Utensils, Watch } from 'lucide-react';
import { HouseExplorer, LoupeExplorer, StallExplorer, TrayExplorer } from '@/components/explorers';
import { Header, Footer } from '@/components/brand';
import { RequestForm } from '@/components/request-form';
import { ContactCta, OtherServices, PhotoCards, ProcessSection } from '@/components/antique-sections';
import { objectFamilies } from '@/lib/catalogue';
import { services, type Kind } from '@/lib/dossiers';
import maisonSuccession from '@/assets/maison-succession.png.asset.json';
import etalObjets from '@/assets/etal-objets.png.asset.json';

const content: Record<Kind, { eyebrow: string; title: string; accent: string; text: string; image: string }> = {
  rachat: { eyebrow: 'Accueil / Rachat', title: 'Rachat d’antiquités', accent: 'à Lille et dans la métropole lilloise', text: 'Nous achetons vos objets anciens, meubles, œuvres décoratives et pièces de valeur. Un premier avis sur photos, puis une proposition claire si l’objet nous intéresse.', image: objectFamilies[2]!.image },
  succession: { eyebrow: 'Accueil / Succession', title: 'Succession et débarras', accent: 'la maison, pièce par pièce', text: 'Avant de vider un logement, nous regardons ensemble ce qui mérite une estimation. Nous organisons ensuite le débarras selon le volume et les accès.', image: maisonSuccession.url },
  estimation: { eyebrow: 'Accueil / Estimation', title: 'Estimation gratuite', accent: 'vos objets anciens à la loupe', text: 'Quelques photos nous permettent de vous donner un premier avis, gratuit et sans engagement. Vous décidez ensuite de vendre ou non.', image: objectFamilies[0]!.image },
  brocante: { eyebrow: 'Accueil / Brocante', title: 'Brocante et objets vintage', accent: 'les pépites se cachent partout', text: 'Mobilier, luminaires, vaisselle, livres, jouets et curiosités : présentez-nous vos objets, même lorsque vous ne connaissez pas leur histoire.', image: etalObjets.url },
};

const quotes: Record<Kind, [string, string]> = {
  rachat: ['Il n’est pas utile de nettoyer, restaurer ou faire réparer un objet avant de nous le montrer :', 'une intervention mal adaptée peut réduire son intérêt.'],
  estimation: ['L’estimation est gratuite,', 'que vous décidiez ensuite de vendre ou non.'],
  succession: ['Inutile de trier avant de nous appeler :', 'nous repérons d’abord ce qui a une valeur.'],
  brocante: ['Même sans connaître son histoire,', 'un objet mérite d’être regardé avant d’être jeté.'],
};

const examCards = [
  { title: 'L’époque et la provenance', text: 'Ce que vous savez de l’objet et de son histoire nous aide à le situer.', image: objectFamilies[3]!.image },
  { title: 'La signature ou la marque', text: 'Poinçon, cachet, étiquette ou signature : un détail qui change beaucoup.', image: objectFamilies[2]!.image },
  { title: 'L’état', text: 'Manques, restaurations, usure : nous les regardons sans a priori.', image: objectFamilies[6]!.image },
  { title: 'La rareté', text: 'L’intérêt sur le marché de l’ancien, pour une pièce seule ou un ensemble.', image: objectFamilies[5]!.image },
];

const categoryStrip = [
  { icon: Gem, title: 'Bijoux et or', text: 'Bijoux anciens, métaux précieux.' },
  { icon: Utensils, title: 'Arts de la table', text: 'Argenterie, porcelaine et cristal.' },
  { icon: Watch, title: 'Horlogerie', text: 'Montres, pendules et mécanismes anciens.' },
  { icon: Armchair, title: 'Mobilier', text: 'Meubles et pièces de décoration.' },
  { icon: Frame, title: 'Tableaux', text: 'Peintures, cadres et miroirs.' },
  { icon: Coins, title: 'Collections', text: 'Monnaies, médailles et jouets anciens.' },
];

function CategoryStrip() {
  return <div className="av-marquee av-category-strip" aria-label="Ce que nous rachetons"><div>{[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{categoryStrip.map((item) => <li key={item.title}><item.icon size={20} strokeWidth={1.4} /><span><strong>{item.title}</strong>{item.text}</span></li>)}</ul>)}</div></div>;
}

export function ServicePage({ kind }: { kind: Kind }) {
  const navigate = useNavigate();
  const data = content[kind];
  return <div className="app-shell"><Header /><main className="av-page"><section className="av-section av-service-hero"><div><nav className="av-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link> / {data.eyebrow.split(' / ')[1]}</nav><h1>{data.title}<br /><em>{data.accent}</em></h1><p>{data.text}</p><Link to={services[kind].path} hash="demande" className="av-gold-button"><Camera size={16} /> Envoyer des photos</Link></div><div className="av-service-hero-image"><img src={data.image} alt={services[kind].label} width={510} height={420} fetchPriority="high" /><KeyRound size={25} /></div></section>{kind === 'succession' ? <HouseExplorer /> : kind === 'brocante' ? <StallExplorer /> : kind === 'rachat' ? <><TrayExplorer /><CategoryStrip /></> : <LoupeExplorer />}<section className="av-service-notes"><div><h2>{kind === 'succession' ? 'Valoriser avant de débarrasser' : kind === 'brocante' ? 'Chaque objet a ses indices' : 'Une solution simple, un avis humain'}</h2><p>{kind === 'succession' ? 'Les objets pouvant présenter un intérêt sont identifiés en premier. Vous pouvez ensuite choisir une estimation, une proposition de rachat ou une organisation complète du débarras.' : 'Nous regardons l’époque, l’état, la signature ou la marque, la rareté et la provenance. Aucun prix n’est affiché automatiquement : chaque réponse est préparée par notre équipe.'}</p></div><div><Search size={23} /><h3>Ce que nous pouvons examiner</h3><p>Bijoux, montres, argenterie, porcelaine, tableaux, monnaies, sculptures, mobilier, objets vintage et curiosités.</p></div></section><section className="av-section av-dark av-quote av-service-quote"><p>{quotes[kind][0]} <em>{quotes[kind][1]}</em></p></section>{kind === 'rachat' && <section className="av-exam"><h2>Ce que nous regardons avant un rachat</h2><div>{examCards.map((card) => <article key={card.title}><img src={card.image} alt="" width={402} height={402} loading="lazy" /><h3>{card.title}</h3><p>{card.text}</p></article>)}</div></section>}{kind === 'estimation' && <PhotoCards />}<section className="av-request-zone" id="demande"><div className="av-request-heading"><p>VOTRE DEMANDE DÉTAILLÉE</p><h2>Quelques photos, <em>quelques mots.</em></h2><span>Remplissez ce formulaire si vous préférez ne pas passer par WhatsApp.</span></div><ClientOnly fallback={<div className="form-panel loading">Chargement du formulaire…</div>}><RequestForm kind={kind} onBack={() => void navigate({ to: '/' })} /></ClientOnly></section><ProcessSection title={kind === 'succession' ? 'Comment se passe un débarras' : 'Comment se passe un rachat'} /><OtherServices current={kind} /><ContactCta /></main><Footer /></div>;
}
