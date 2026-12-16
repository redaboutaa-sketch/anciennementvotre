import { useState } from 'react';
import { ClientOnly, Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight, Camera, CheckCircle2, KeyRound, Search } from 'lucide-react';
import { Header, Footer } from '@/components/brand';
import { RequestForm } from '@/components/request-form';
import { ContactCta, OtherServices, ProcessSection } from '@/components/antique-sections';
import { familyById, objectFamilies } from '@/lib/catalogue';
import { services, type Kind } from '@/lib/dossiers';
import maisonSuccession from '@/assets/maison-succession.png.asset.json';
import etalBrocante from '@/assets/etal-brocante.png.asset.json';

const content: Record<Kind, { eyebrow: string; title: string; accent: string; text: string; image: string }> = {
  rachat: { eyebrow: 'Accueil / Rachat', title: 'Rachat d’antiquités', accent: 'à Lille et dans la métropole lilloise', text: 'Nous achetons vos objets anciens, meubles, œuvres décoratives et pièces de valeur. Un premier avis sur photos, puis une proposition claire si l’objet nous intéresse.', image: objectFamilies[2]!.image },
  succession: { eyebrow: 'Accueil / Succession', title: 'Succession et débarras', accent: 'la maison, pièce par pièce', text: 'Avant de vider un logement, nous regardons ensemble ce qui mérite une estimation. Nous organisons ensuite le débarras selon le volume et les accès.', image: maisonSuccession.url },
  estimation: { eyebrow: 'Accueil / Estimation', title: 'Estimation gratuite', accent: 'vos objets anciens à la loupe', text: 'Quelques photos nous permettent de vous donner un premier avis, gratuit et sans engagement. Vous décidez ensuite de vendre ou non.', image: objectFamilies[0]!.image },
  brocante: { eyebrow: 'Accueil / Brocante', title: 'Brocante et objets vintage', accent: 'les pépites se cachent partout', text: 'Mobilier, luminaires, vaisselle, livres, jouets et curiosités : présentez-nous vos objets, même lorsque vous ne connaissez pas leur histoire.', image: etalBrocante.url },
};

function FamilyTabs({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return <div className="av-family-tabs" role="group" aria-label="Famille d’objets">{objectFamilies.map((family) => <button type="button" key={family.id} aria-pressed={selected === family.id} onClick={() => onSelect(family.id)}>{family.name}</button>)}</div>;
}

function ObjectExplorer({ mode }: { mode: 'rachat' | 'estimation' }) {
  const [selected, setSelected] = useState('bijoux');
  const [zoom, setZoom] = useState(1);
  const family = familyById(selected);
  return <section className={`av-section av-dark av-explorer av-${mode}`}><h2>{mode === 'rachat' ? <>Sur le plateau, <em>ce que nous rachetons</em></> : <>Votre objet <em>à la loupe</em></>}</h2><p>{mode === 'rachat' ? 'Huit familles d’objets anciens. Choisissez-en une pour voir ce que nous regardons.' : 'Choisissez une famille et ajustez le grossissement : voici les photos qui nous aident à le faire à distance.'}</p><FamilyTabs selected={selected} onSelect={(id) => { setSelected(id); setZoom(1); }} /><div className="av-explorer-body"><div className="av-object-stage"><img src={family.image} alt={family.name} width={402} height={402} style={{ transform: `scale(${zoom})` }} /><span className="av-stage-label">{family.name}</span></div><div className="av-object-detail"><h3>{family.name}</h3><p>{family.description}</p>{mode === 'estimation' && <label className="av-zoom">Grossissement <span>× {zoom.toFixed(1)}</span><input aria-label="Grossissement de l’objet" type="range" min="1" max="2.5" step="0.1" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} /></label>}<div><strong>Ce que nous regardons</strong><p>{family.examine}</p></div><div><strong>Les photos à nous envoyer</strong><p>{family.photos}</p></div><Link to={services[mode].path} hash="demande" className="av-gold-button"><Camera size={15} /> Envoyer ces photos</Link></div></div></section>;
}

const rooms = [
  { name: 'Grenier', text: 'Livres, archives, vieilles affaires et petits objets oubliés.', objects: 'Livres, curiosités, tableaux' },
  { name: 'Chambre', text: 'Bijoux, montres et petites pièces personnelles à mettre de côté.', objects: 'Bijoux, montres, argenterie' },
  { name: 'Bureau', text: 'Livres, collections, tableaux et objets de vitrine.', objects: 'Livres, monnaies, tableaux' },
  { name: 'Salon', text: 'Les murs et la cheminée : tableaux, miroirs anciens, pendules et statuettes.', objects: 'Tableaux, miroirs, bronzes' },
  { name: 'Salle à manger', text: 'Argenterie, porcelaine, cristal et mobilier ancien.', objects: 'Argenterie, porcelaine, mobilier' },
  { name: 'Cave & garage', text: 'Outils anciens, objets techniques et pièces vintage.', objects: 'Curiosités, vintage, collections' },
];

function HouseExplorer() {
  const [selected, setSelected] = useState('Salon');
  const room = rooms.find((item) => item.name === selected) ?? rooms[3]!;
  return <section className="av-section av-dark av-house"><h2>La maison, <em>pièce par pièce</em></h2><p>Avant de vider un logement, voici où regarder. Les objets à mettre de côté pour une estimation ne sont pas toujours les plus visibles.</p><div className="av-house-body"><div className="av-house-plan" role="group" aria-label="Pièces de la maison">{rooms.map((item) => <button type="button" key={item.name} aria-pressed={selected === item.name} onClick={() => setSelected(item.name)}><KeyRound size={20} /><span>{item.name}</span></button>)}</div><aside><span>OU REGARDER</span><h3>{room.name}</h3><p>{room.text}</p><div>{room.objects.split(', ').map((object) => <span key={object}><CheckCircle2 size={15} />{object}</span>)}</div></aside></div></section>;
}

const stallPoints = [
  { title: 'Pendules, réveils et horloges', text: 'La marque, le mécanisme et l’état du cadran.', x: 34, y: 81 },
  { title: 'Téléphones anciens', text: 'Le modèle, la matière, les accessoires et le fonctionnement.', x: 91, y: 38 },
  { title: 'Bronzes et statuettes', text: 'La signature, la fonte, le sujet et la patine.', x: 71, y: 40 },
  { title: 'Vases et objets décoratifs', text: 'Le décor, la matière, la marque et les restaurations.', x: 20, y: 40 },
  { title: 'Vieux papiers et collections', text: 'Cartes postales, timbres, affiches et petites collections.', x: 87, y: 72 },
  { title: 'Instruments et objets techniques', text: 'La marque, l’époque, la rareté et l’état.', x: 62, y: 77 },
];

function StallExplorer() {
  const [selected, setSelected] = useState(0);
  const point = stallPoints[selected]!;
  return <section className="av-section av-dark av-stall"><h2>Un étal de brocante, <em>point par point</em></h2><p>Sur un étal, tout se mélange. Promenez le projecteur, visez un objet numéroté : voici ce que nous regardons sur chacun.</p><div className="av-stall-image"><img src={etalBrocante.url} alt="Étal de brocante composé de nombreux objets anciens" width={1162} height={638} loading="lazy" /><span className="av-stall-counter">{selected + 1} / 6</span><span className="av-stall-caption">Brocante : un étal sous le projecteur</span>{stallPoints.map((item, index) => <button type="button" key={item.title} aria-label={`Voir : ${item.title}`} aria-pressed={selected === index} onClick={() => setSelected(index)} style={{ left: `${item.x}%`, top: `${item.y}%` }}>{index + 1}</button>)}</div><div className="av-stall-detail"><span>{selected + 1} / {stallPoints.length}</span><h3>{point.title}</h3><p>{point.text}</p></div></section>;
}

export function ServicePage({ kind }: { kind: Kind }) {
  const navigate = useNavigate();
  const data = content[kind];
  return <div className="app-shell"><Header /><main className="av-page"><section className="av-section av-service-hero"><div><p className="av-breadcrumb">{data.eyebrow}</p><h1>{data.title}<br /><em>{data.accent}</em></h1><p>{data.text}</p><Link to={services[kind].path} hash="demande" className="av-gold-button"><Camera size={16} /> Envoyer des photos</Link></div><div className="av-service-hero-image"><img src={data.image} alt={services[kind].label} width={510} height={420} fetchPriority="high" /><KeyRound size={25} /></div></section>{kind === 'succession' ? <HouseExplorer /> : kind === 'brocante' ? <StallExplorer /> : <ObjectExplorer mode={kind} />}<section className="av-service-notes"><div><h2>{kind === 'succession' ? 'Valoriser avant de débarrasser' : kind === 'brocante' ? 'Chaque objet a ses indices' : 'Une solution simple, un avis humain'}</h2><p>{kind === 'succession' ? 'Les objets pouvant présenter un intérêt sont identifiés en premier. Vous pouvez ensuite choisir une estimation, une proposition de rachat ou une organisation complète du débarras.' : 'Nous regardons l’époque, l’état, la signature ou la marque, la rareté et la provenance. Aucun prix n’est affiché automatiquement : chaque réponse est préparée par notre équipe.'}</p></div><div><Search size={23} /><h3>Ce que nous pouvons examiner</h3><p>Bijoux, montres, argenterie, porcelaine, tableaux, monnaies, sculptures, mobilier, objets vintage et curiosités.</p></div></section><section className="av-request-zone" id="demande"><div className="av-request-heading"><p>VOTRE DEMANDE DÉTAILLÉE</p><h2>Quelques photos, <em>quelques mots.</em></h2><span>Remplissez ce formulaire si vous préférez ne pas passer par WhatsApp.</span></div><ClientOnly fallback={<div className="form-panel loading">Chargement du formulaire…</div>}><RequestForm kind={kind} onBack={() => void navigate({ to: '/' })} /></ClientOnly></section><ProcessSection title={kind === 'succession' ? 'Comment se passe un débarras' : 'Comment se passe un rachat'} /><OtherServices current={kind} /><ContactCta /></main><Footer /></div>;
}
