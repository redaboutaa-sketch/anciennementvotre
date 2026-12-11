import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/service-page';
import { meta, services } from '@/lib/dossiers';
export const Route = createFileRoute('/brocante-vintage')({ head: () => meta(services.brocante.label, services.brocante.text), component: () => <ServicePage kind="brocante" /> });
