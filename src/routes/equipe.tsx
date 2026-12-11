import { createFileRoute,type ErrorComponentProps } from '@tanstack/react-router';
import { z } from 'zod';
import { Header,Footer } from '@/components/brand';
import { Team } from '@/components/team';
import { meta } from '@/lib/dossiers';
export const Route=createFileRoute('/equipe')({validateSearch:z.object({q:z.string().optional(),kind:z.string().optional(),status:z.string().optional()}),head:()=>({...meta('Espace équipe','Le suivi privé des demandes adressées à Anciennement vôtre.'),meta:[...meta('Espace équipe','Le suivi privé des demandes adressées à Anciennement vôtre.').meta,{name:'robots',content:'noindex'}]}),component:TeamPage,errorComponent:({error}:ErrorComponentProps)=><div className="login-panel"><h1>Accès aux dossiers</h1><p>{error instanceof Error?error.message:'Impossible de charger les dossiers.'}</p><a href="/equipe">Réessayer</a></div>});
function TeamPage(){const filters=Route.useSearch();const navigate=Route.useNavigate();return <div className="app-shell"><Header/><main><Team filters={{...(filters.q?{q:filters.q}:{}),...(filters.kind?{kind:filters.kind}:{}),...(filters.status?{status:filters.status}:{})}} onFilters={f=>void navigate({to:'.',search:f,replace:true})}/></main><Footer/></div>}
