import { useNavigate } from '@tanstack/react-router';
import { Header, Footer } from '@/components/brand';
import { RequestForm } from '@/components/request-form';
import type { Kind } from '@/lib/dossiers';
export function ServicePage({ kind }: { kind: Kind }) { const navigate = useNavigate(); return <div className="app-shell"><Header /><main><RequestForm kind={kind} onBack={() => void navigate({ to: '/' })} /></main><Footer /></div>; }
