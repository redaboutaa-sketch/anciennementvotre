import { useMemo, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { Camera, Mail, MessageCircle } from 'lucide-react';
import { Header, Footer } from '@/components/brand';
import { AreaSection, ContactCta, ContactMethods, PhotoGuidance } from '@/components/antique-sections';
import { meta, services, type Kind } from '@/lib/dossiers';
import contactTelephone from '@/assets/contact-telephone.png.asset.json';

export const Route = createFileRoute('/contact')({ head: () => meta('Contact et estimation gratuite à Loos, Lille et dans le Nord', 'Contactez Anciennement vôtre par WhatsApp, téléphone ou email et préparez votre message pour faire estimer vos objets.'), component: ContactPage });

function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [kind, setKind] = useState<Kind>('rachat');
  const [text, setText] = useState('');
  const message = useMemo(() => [`Bonjour Anciennement vôtre,`, '', `Demande : ${services[kind].label}`, `Nom : ${name || '…'}`, phone ? `Téléphone : ${phone}` : '', '', text || 'Décrivez ici votre objet, votre lot ou le logement concerné.'].filter(Boolean).join('\n'), [name, phone, kind, text]);
  const whatsapp = `https://wa.me/33762142467?text=${encodeURIComponent(message)}`;
  const email = `mailto:anciennementvotredh@gmail.com?subject=${encodeURIComponent(`Demande — ${services[kind].label}`)}&body=${encodeURIComponent(message)}`;
  return <div className="app-shell"><Header /><main className="av-page"><section className="av-section av-service-hero av-contact-hero"><div><p className="av-breadcrumb">Accueil / Contact</p><h1>Contact et estimation gratuite<br /><em>à Loos, Lille et dans le Nord</em></h1><p>Le plus simple reste WhatsApp : quelques photos, une ligne sur l’objet, et nous vous répondons. Le téléphone et l’email fonctionnent aussi bien.</p></div><div className="av-service-hero-image"><img src={contactTelephone.url} alt="Photographier un objet ancien avec un téléphone" width={516} height={480} fetchPriority="high" /></div></section><ContactMethods /><section className="av-message-section"><form className="av-message-form" onSubmit={(event) => event.preventDefault()}><h2>Préparer votre message</h2><p>Ce formulaire compose votre message, puis l’ouvre dans WhatsApp ou votre messagerie. Rien n’est enregistré sur cette page.</p><label>Votre nom<input value={name} maxLength={100} autoComplete="name" onChange={(event) => setName(event.target.value)} placeholder="Camille" /></label><label>Téléphone <span>facultatif</span><input type="tel" value={phone} maxLength={30} autoComplete="tel" onChange={(event) => setPhone(event.target.value)} /></label><label>Votre demande<select value={kind} onChange={(event) => setKind(event.target.value as Kind)}>{Object.entries(services).map(([value, service]) => <option key={value} value={value}>{service.label}</option>)}</select></label><label>Votre message<textarea value={text} maxLength={2000} onChange={(event) => setText(event.target.value)} placeholder="Objet, époque si connue, état, commune… Les photos pourront ensuite être ajoutées dans WhatsApp." rows={6} /></label><div className="av-message-actions"><a href={whatsapp} target="_blank" rel="noreferrer" className="av-green-button"><MessageCircle size={17} /> Ouvrir WhatsApp</a><a href={email} className="av-outline-dark-button"><Mail size={17} /> Ouvrir ma messagerie</a></div></form><div className="av-message-side"><div className="av-message-preview"><span>Votre message, tel qu’il partira</span><pre>{message}</pre></div><PhotoGuidance /></div></section><AreaSection /><ContactCta /></main><Footer /></div>;
}
