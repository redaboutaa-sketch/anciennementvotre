import { Link } from '@tanstack/react-router';
import { Camera, Home, KeyRound, LockKeyhole, MessageCircle, Search } from 'lucide-react';

const navigation = [
  { label: 'Rachat', to: '/rachat-antiquites' },
  { label: 'Succession', to: '/debarras-succession' },
  { label: 'Estimation', to: '/estimation-gratuite' },
  { label: 'Brocante', to: '/brocante-vintage' },
] as const;

export function Brand() {
  return <Link to="/" className="brand av-brand" aria-label="Anciennement vôtre, accueil"><KeyRound className="av-brand-key" size={25} strokeWidth={1.2} /><span className="brand-name">Anciennement <i>vôtre</i></span></Link>;
}

export function Header() {
  return <div className="av-header-wrap"><header className="site-header av-header"><Brand /><nav className="av-nav" aria-label="Navigation principale">{navigation.map((item) => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }}>{item.label}</Link>)}<Link to="/objets-recherches" search={{ q: '', famille: '' }} activeProps={{ className: 'active' }}>Objets recherchés</Link><Link to="/contact" activeProps={{ className: 'active' }}>Contact</Link></nav><Link to="/estimation-gratuite" hash="demande" className="av-header-cta"><Camera size={15} /> Envoyer des photos</Link></header></div>;
}

export function Footer() {
  return <><footer className="site-footer av-footer"><div className="av-footer-heading"><span>Anciennement vôtre,</span><KeyRound size={25} /></div><div className="av-footer-grid"><div><h2>Services</h2><Link to="/rachat-antiquites">Rachat d’antiquités</Link><Link to="/debarras-succession">Débarras de succession</Link><Link to="/estimation-gratuite">Estimation gratuite</Link><Link to="/brocante-vintage">Brocante et objets vintage</Link></div><div><h2>Le site</h2><Link to="/">Accueil</Link><Link to="/objets-recherches" search={{ q: '', famille: '' }}>Objets recherchés</Link><Link to="/contact">Contact</Link><a href="https://royalblue-ferret-139346.hostingersite.com/" target="_blank" rel="noreferrer">Notre site principal</a></div><div><h2>Informations</h2><Link to="/confidentialite">Confidentialité</Link><Link to="/equipe"><LockKeyhole size={12} /> Espace équipe</Link><a href="tel:+33762142467">07 62 14 24 67</a><a href="mailto:anciennementvotredh@gmail.com">Nous écrire</a></div><div><h2>Zone d’intervention</h2><p>Loos, Lille, Haubourdin, Lambersart, La Madeleine, Marcq-en-Barœul, Wattignies, Seclin, Villeneuve-d’Ascq, Roubaix, Tourcoing, Armentières et le Nord, selon secteur.</p></div></div><p className="av-footer-bottom">© {new Date().getFullYear()} Anciennement vôtre, antiquaire et brocanteur à Loos (Nord).</p></footer><nav className="tab-bar av-tab-bar" aria-label="Navigation mobile"><Link to="/" activeOptions={{ exact: true }} activeProps={{ className: 'active' }}><Home size={20} /><span>Accueil</span></Link><Link to="/objets-recherches" search={{ q: '', famille: '' }} activeProps={{ className: 'active' }}><Search size={20} /><span>Objets</span></Link><Link to="/estimation-gratuite" hash="demande"><Camera size={20} /><span>Photos</span></Link><Link to="/contact" activeProps={{ className: 'active' }}><MessageCircle size={20} /><span>Contact</span></Link><Link to="/equipe" activeProps={{ className: 'active' }}><LockKeyhole size={19} /><span>Équipe</span></Link></nav></>;
}
