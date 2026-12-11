import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, MessageCircle, ShieldCheck, Camera, HandHeart, Sparkles, ArrowUpRight } from 'lucide-react';
import { Header, Footer } from '@/components/brand';
import { meta, services, serviceKinds } from '@/lib/dossiers';
import antique from '@/assets/antiquites.asset.json';
import lot from '@/assets/lot.asset.json';
import vintage from '@/assets/vintage.asset.json';
import maison from '@/assets/maison.asset.json';
export const Route = createFileRoute('/')({ head: () => meta('Comment pouvons-nous vous aider ?', 'Estimation gratuite, rachat d’antiquités, brocante et objets vintage, débarras de succession à Loos près de Lille.'), component: Home });
const cards = {
  estimation: { img: antique.url, alt: 'Vase ancien et pendule sur une table en bois', tag: 'UN PREMIER AVIS' },
  rachat: { img: lot.url, alt: 'Objets anciens et tableau sur une table en chêne', tag: 'VENDRE VOS PIÈCES' },
  brocante: { img: vintage.url, alt: 'Objets vintage de brocante', tag: 'VINTAGE ET BROCANTE' },
  succession: { img: maison.url, alt: 'Intérieur d’une maison ancienne', tag: 'UN LOGEMENT À VIDER' },
} as const;
function Home() {
  return <div className="app-shell"><Header /><main>
    <section className="intro"><p className="eyebrow"><span /> UNE NOUVELLE HISTOIRE POUR VOS OBJETS</p><h1>Comment pouvons-nous<br /> <em>vous aider ?</em></h1><p className="intro-sub">Choisissez votre service, envoyez quelques photos<br className="desktop-break" /> et recevez la réponse de notre équipe.</p><div className="intro-tag"><Sparkles size={14} /> Votre histoire mérite notre attention</div></section>
    <section className="request-cards four" aria-label="Choisissez votre service">{serviceKinds.map((k, i) => <Link key={k} to={services[k].path} className="request-card"><div className="card-photo"><img src={cards[k].img} alt={cards[k].alt} fetchPriority={i === 0 ? 'high' : 'auto'} loading={i < 2 ? 'eager' : 'lazy'} /><span className="card-number">0{i + 1}</span></div><div className="card-content"><span className="card-category">{cards[k].tag}</span><h2>{services[k].label}</h2><p>{services[k].text}</p><span className="card-cta">Commencer ma demande <ArrowRight size={20} /></span></div></Link>)}</section>
    <section className="trust-strip"><div><Camera size={22} /><span><strong>Quelques photos suffisent</strong><small>Depuis votre téléphone, simplement</small></span></div><div><HandHeart size={23} /><span><strong>Un regard humain et attentif</strong><small>Chaque demande est étudiée par notre équipe</small></span></div><div><ShieldCheck size={22} /><span><strong>Gratuit et sans engagement</strong><small>Vos informations restent confidentielles</small></span></div></section>
    <section className="whatsapp-block"><div className="whatsapp-icon"><MessageCircle size={24} /></div><div><h3>J’hésite entre plusieurs services</h3><p>Écrivez-nous sur WhatsApp, nous vous orientons.</p></div><a href="https://wa.me/33762142467" target="_blank" rel="noreferrer">J’hésite entre plusieurs services <ArrowUpRight size={17} /></a></section>
    <p className="signature">Les objets traversent le temps. <i>Nous les accompagnons.</i></p>
  </main><Footer /></div>;
}
