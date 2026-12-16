import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Camera, Search } from 'lucide-react';
import { z } from 'zod';
import { Header, Footer } from '@/components/brand';
import { ContactCta } from '@/components/antique-sections';
import { objectFamilies } from '@/lib/catalogue';
import { meta } from '@/lib/dossiers';
import porcelaine from '@/assets/porcelaine.png.asset.json';

const searchSchema = z.object({ q: z.string().default('').catch(''), famille: z.string().default('').catch('') });

export const Route = createFileRoute('/objets-recherches')({ validateSearch: searchSchema, head: () => meta('Les objets anciens et de collection que nous rachetons', 'Recherchez parmi huit familles d’objets anciens : bijoux, montres, argenterie, porcelaine, tableaux, monnaies, sculptures et curiosités.'), component: ObjectsPage });

function ObjectsPage() {
  const { q, famille } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeFamily = objectFamilies.some((family) => family.id === famille) ? famille : '';
  const needle = q.trim().toLocaleLowerCase('fr');
  const filtered = objectFamilies.filter((family) => (!activeFamily || family.id === activeFamily) && (!needle || `${family.name} ${family.short} ${family.description}`.toLocaleLowerCase('fr').includes(needle)));
  const update = (values: { q?: string; famille?: string }) => void navigate({ to: '.', replace: true, search: (previous) => ({ ...previous, ...values }) });
  return <div className="app-shell"><Header /><main className="av-page"><section className="av-section av-service-hero av-objects-hero"><div><p className="av-breadcrumb">Accueil / Objets recherchés</p><h1>Les objets anciens<br />et de <em>collection que nous rachetons</em></h1><p>Huit familles d’objets et, pour chacune, des exemples de ce que nous recherchons à Lille et dans le Nord. La liste n’est pas limitative : envoyez-nous l’objet quand même.</p></div><div className="av-service-hero-image"><img src={porcelaine.url} alt="Vase ancien en porcelaine" width={402} height={402} fetchPriority="high" /></div></section><section className="av-object-search"><div className="av-search-panel"><label htmlFor="object-query">Quel objet avez-vous ?</label><div><Search size={21} /><input id="object-query" value={q} onChange={(event) => update({ q: event.target.value })} placeholder="Une pendule, des couverts, un vieux téléphone…" />{(q || activeFamily) && <button type="button" onClick={() => update({ q: '', famille: '' })}>Effacer</button>}</div></div><div className="av-search-chips" role="group" aria-label="Filtrer par famille"><button type="button" aria-pressed={!activeFamily} onClick={() => update({ famille: '' })}>Tout voir</button>{objectFamilies.map((family) => <button type="button" key={family.id} aria-pressed={activeFamily === family.id} onClick={() => update({ famille: activeFamily === family.id ? '' : family.id })}>{family.name}</button>)}</div><p className="av-search-count" aria-live="polite">{filtered.length} famille{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''}</p>{filtered.length ? <div className="av-search-results">{filtered.map((family) => <article key={family.id}><img src={family.image} alt={family.name} width={402} height={402} loading="lazy" /><div><h2>{family.name}</h2><p>{family.description}</p><span><strong>Ce que nous regardons</strong>{family.examine}</span><Link to="/estimation-gratuite" hash="demande">Faire estimer cet objet <ArrowRight size={16} /></Link></div></article>)}</div> : <div className="av-no-result"><Search size={32} /><h2>Nous ne connaissons pas encore ce mot</h2><p>Essayez un terme plus simple, ou envoyez-nous une photo : la liste n’est pas limitative.</p><Link to="/estimation-gratuite" hash="demande" className="av-gold-button"><Camera size={16} /> Envoyer une photo</Link></div>}</section><ContactCta /></main><Footer /></div>;
}
