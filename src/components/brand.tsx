import { Link } from '@tanstack/react-router';
import { ArrowUpRight, MapPin, LockKeyhole } from 'lucide-react';
export function Brand(){return <Link to="/" className="brand" aria-label="Anciennement vôtre, accueil"><span className="brand-name">Anciennement <i>vôtre</i><span className="brand-star">✧</span></span><span className="brand-sub">ANTIQUAIRE & BROCANTEUR</span></Link>}
export function Header(){return <header className="site-header"><Brand/><a href="https://royalblue-ferret-139346.hostingersite.com/" target="_blank" rel="noreferrer" className="back-site">Notre site <ArrowUpRight size={15}/></a></header>}
export function Footer(){return <footer className="site-footer"><div><span>© {new Date().getFullYear()} Anciennement vôtre</span><span className="location"><MapPin size={13}/> Loos, près de Lille</span></div><nav><Link to="/confidentialite">Confidentialité</Link><Link to="/equipe"><LockKeyhole size={13}/> Espace équipe</Link></nav></footer>}
