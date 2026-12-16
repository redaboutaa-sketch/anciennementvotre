import { Link } from '@tanstack/react-router';
import { ArrowRight, Camera, CheckCircle2, Home, Mail, MapPin, MessageCircle, Phone, Search } from 'lucide-react';
import { objectFamilies, processSteps } from '@/lib/catalogue';
import { serviceKinds, services, type Kind } from '@/lib/dossiers';
import maison from '@/assets/maison-succession.png.asset.json';
import telephonePhotos from '@/assets/telephone-photos.png.asset.json';

export function ObjectGrid({ limit }: { limit?: number }) {
  const families = typeof limit === 'number' ? objectFamilies.slice(0, limit) : objectFamilies;
  return <div className="av-object-grid">{families.map((family) => <Link key={family.id} to="/objets-recherches" search={{ q: '', famille: family.id }} className="av-object-card"><img src={family.image} alt={family.name} width={402} height={402} loading="lazy" /><div><h3>{family.name}</h3><p>{family.short}</p><span aria-hidden="true">↗</span></div></Link>)}</div>;
}

export function ProcessSection({ title = 'Comment ça se passe' }: { title?: string }) {
  return <section className="av-section av-dark av-process"><h2>{title}</h2><div className="av-process-grid">{processSteps.map((step, index) => <article key={step.title}><span className="av-step-number">{index + 1}</span><img src={step.image} alt="" width={408} height={315} loading="lazy" /><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>;
}

export function AreaSection() {
  return <section className="av-section av-dark av-area"><div className="av-area-copy"><h2>À domicile à Lille<br />et autour de Loos</h2><p>Nous sommes à Loos, aux portes de Lille. Selon l’endroit, la nature et le volume des objets, voici comment nous procédons.</p><div className="av-area-points"><div><Home size={18} /><span><strong>Métropole lilloise</strong>Déplacement à domicile pour les objets sur place.</span></div><div><MapPin size={18} /><span><strong>Nord et Pas-de-Calais</strong>Étude au cas par cas, pour un lot ou une succession.</span></div><div><MessageCircle size={18} /><span><strong>Où que vous soyez</strong>Un premier avis sur photos, par WhatsApp.</span></div></div><p className="av-area-label">Communes les plus fréquentes</p><div className="av-city-list">{['Loos', 'Lille', 'Haubourdin', 'Lambersart', 'La Madeleine', 'Marcq-en-Barœul', 'Wattignies', 'Seclin', 'Roubaix', 'Tourcoing'].map((city) => <span key={city}>{city}</span>)}</div><Link to="/contact" className="av-gold-button">Nous contacter <ArrowRight size={16} /></Link></div><div className="av-map"><iframe title="Carte de Loos et de la métropole lilloise" src="https://www.openstreetmap.org/export/embed.html?bbox=2.9200%2C50.5400%2C3.1600%2C50.6900&amp;layer=mapnik&amp;marker=50.6098%2C3.0144" loading="lazy" /><span className="av-map-pin"><MapPin size={20} /> Loos</span></div></section>;
}

export function ContactCta() {
  return <section className="av-section av-contact-cta"><div><h2>Parlons de <em>vos objets</em></h2><ol><li><span>1</span>Photographiez l’objet, ses marques, ses défauts.</li><li><span>2</span>Envoyez les photos par WhatsApp ou avec notre formulaire.</li><li><span>3</span>Nous vous répondons avec un premier avis, gratuit et sans engagement.</li></ol><div className="av-cta-actions"><Link to="/estimation-gratuite" hash="demande" className="av-gold-button"><Camera size={16} /> Envoyer des photos</Link><a href="tel:+33762142467" className="av-outline-button"><Phone size={16} /> 07 62 14 24 67</a></div><p className="av-cta-contact">Ou par écrit : <a href="mailto:anciennementvotredh@gmail.com">anciennementvotredh@gmail.com</a></p></div><img src={telephonePhotos.url} alt="Téléphone permettant d’envoyer les photos d’un objet ancien" width={510} height={591} loading="lazy" /></section>;
}

export function OtherServices({ current }: { current?: Kind }) {
  return <section className="av-other-services"><h2>Nos autres <em>services</em></h2><div>{serviceKinds.filter((kind) => kind !== current).map((kind, index) => <Link key={kind} to={services[kind].path}><img src={objectFamilies[(index + 2) % objectFamilies.length]?.image ?? maison.url} alt="" width={90} height={90} loading="lazy" /><h3>{services[kind].label}</h3><p>{services[kind].text}</p><ArrowRight size={20} /></Link>)}</div></section>;
}

export function ContactMethods() {
  return <div className="av-contact-methods"><a className="featured" href="https://wa.me/33762142467" target="_blank" rel="noreferrer"><MessageCircle size={24} /><strong>Envoyer des photos par WhatsApp</strong><span>Le plus rapide pour un premier avis, gratuit et sans engagement.</span></a><a href="tel:+33762142467"><Phone size={22} /><strong>Appeler le 07 62 14 24 67</strong><span>Pour décrire un lot, une maison à vider ou convenir d’un passage.</span></a><a href="mailto:anciennementvotredh@gmail.com"><Mail size={22} /><strong>Écrire un email</strong><span>anciennementvotredh@gmail.com</span></a></div>;
}

export function PhotoGuidance() {
  return <aside className="av-photo-guidance"><h2>Quelles photos envoyer ?</h2><p>Pour un premier avis utile, trois vues suffisent le plus souvent.</p>{[['1. L’objet en entier', 'Placez-le sur un fond neutre et à la lumière du jour.'], ['2. Les marques, de près', 'Signatures, poinçons et étiquettes nous renseignent beaucoup.'], ['3. Les éventuels défauts', 'Éclats, fêles, manques ou usure : sans chercher à les cacher.']].map(([title, text]) => <div key={title}><CheckCircle2 size={21} /><span><strong>{title}</strong>{text}</span></div>)}<p className="av-guidance-note"><Search size={15} /> Aucune estimation automatique : notre équipe regarde chaque demande.</p></aside>;
}
