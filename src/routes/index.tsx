import { createFileRoute } from '@tanstack/react-router';
import { Header, Footer } from '@/components/brand';
import { HomePage } from '@/components/home-page';
import { meta } from '@/lib/dossiers';

export const Route = createFileRoute('/')({ head: () => meta('Antiquaire et brocanteur à Loos, près de Lille', 'Rachat d’objets anciens, estimation gratuite, brocante et débarras de succession à Loos, Lille et dans le Nord.'), component: Home });

function Home() {
  return <div className="app-shell"><Header /><HomePage /><Footer /></div>;
}
