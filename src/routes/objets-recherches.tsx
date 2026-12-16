import { useEffect } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Camera, Search } from 'lucide-react';
import { z } from 'zod';
import { Header, Footer } from '@/components/brand';
import { ContactCta } from '@/components/antique-sections';
import { objectFamilies, suggestFamilies } from '@/lib/catalogue';
import { meta } from '@/lib/dossiers';
import porcelaine from '@/assets/porcelaine.png.asset.json';

const searchSchema = z.object({ q: z.string().default('').catch(''), famille: z.string().default('').catch('') });

export const Route = createFileRoute('/objets-recherches')({ validateSearch: searchSchema, head: () => meta('Les objets anciens et de collection que nous rachetons', 'Recherchez parmi huit familles d’objets anciens : bijoux, montres, argenterie, porcelaine, tableaux, monnaies, sculptures et curiosités.'), component: ObjectsPage });

function ObjectsPage() {
  const { q, famille } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeFamily = objectFamilies.some((family) => family.id === famille) ? famille : '';
  const typed = q.trim();
  const suggestions = suggestFamilies(typed);
  const shown = typed ? suggestions : objectFamilies;
  const update = (values: { q?: string; famille?: string }) => void navigate({ to: '.', replace: true, resetScroll: false, search: (previous) => ({ ...previous, ...values }) });

  useEffect(() => {
    if (!activeFamily) return;
    document.getElementById(`famille-${activeFamily}`)?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [activeFamily]);

  return (
    <div className="app-shell"><Header /><main className="av-page">
      <section className="av-section av-service-hero av-objects-hero"><div><nav className="av-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link> / Objets recherchés</nav><h1>Les objets anciens<br />et de <em>collection que nous rachetons</em></h1><p>Huit familles d’objets et, pour chacune, des exemples de ce que nous recherchons à Lille et dans le Nord. La liste n’est pas limitative : envoyez-nous l’objet quand même.</p></div><div className="av-service-hero-image"><img src={porcelaine.url} alt="Vase ancien en porcelaine" width={402} height={402} fetchPriority="high" /></div></section>
      <section className="av-object-search">
        <div className="av-search-panel">
          <label htmlFor="object-query">Quel objet avez-vous ?</label>
          <div><Search size={21} /><input id="object-query" value={q} onChange={(event) => update({ q: event.target.value, famille: '' })} placeholder="Une pendule, des couverts, un vieux téléphone…" autoComplete="off" />{(q || activeFamily) && <button type="button" onClick={() => update({ q: '', famille: '' })}>Effacer</button>}</div>
          {typed && <p className="av-search-hint" aria-live="polite">{suggestions.length ? <>« {typed} » : regardez dans {suggestions.map((family, index) => <span key={family.id}>{index > 0 && (index === suggestions.length - 1 ? ' ou ' : ', ')}<button type="button" onClick={() => update({ famille: family.id })}>{family.name}</button></span>)}.</> : <>Nous ne connaissons pas encore « {typed} ».</>}</p>}
        </div>
        <div className="av-search-chips" role="group" aria-label="Aller à une famille">{objectFamilies.map((family) => <button type="button" key={family.id} aria-pressed={activeFamily === family.id} onClick={() => update({ q: '', famille: activeFamily === family.id ? '' : family.id })}><img src={family.image} alt="" width={22} height={22} loading="lazy" />{family.name}</button>)}</div>
        {shown.length ? <div className="av-family-sections">{shown.map((family) => {
          const index = objectFamilies.indexOf(family);
          const views = [{ caption: 'Vue d’ensemble', scale: 1, origin: '50% 50%' }, ...family.points.slice(0, 2).map((point) => ({ caption: point.label, scale: 2.4, origin: `${point.x}% ${point.y}%` }))];
          return (
            <article key={family.id} id={`famille-${family.id}`} className={activeFamily === family.id ? 'is-active' : ''}>
              <header>
                <div><span>Famille {index + 1} sur {objectFamilies.length}</span><h2>{family.name}</h2><p>{family.short}</p></div>
                <div className="av-family-buys"><strong>Ce que nous rachetons</strong><p>{family.buys}</p><Link to="/estimation-gratuite">Ce que nous regardons, à la loupe <ArrowRight size={14} /></Link></div>
              </header>
              <div className="av-family-photos">{views.map((view) => <figure key={view.caption}><span><img src={family.image} alt={`${family.name} : ${view.caption.toLocaleLowerCase('fr')}`} width={402} height={402} loading="lazy" style={{ transform: `scale(${view.scale})`, transformOrigin: view.origin }} /></span><figcaption>{view.caption}</figcaption></figure>)}</div>
              <footer><ul>{family.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul><Link to="/estimation-gratuite" hash="demande" className="av-green-button"><Camera size={15} /> Faire estimer cet objet</Link></footer>
            </article>
          );
        })}</div> : <div className="av-no-result"><Search size={32} /><h2>Nous ne connaissons pas encore ce mot</h2><p>Essayez un terme plus simple, ou envoyez-nous une photo : la liste n’est pas limitative.</p><Link to="/estimation-gratuite" hash="demande" className="av-gold-button"><Camera size={16} /> Envoyer une photo</Link></div>}
      </section>
      <ContactCta />
    </main><Footer /></div>
  );
}
