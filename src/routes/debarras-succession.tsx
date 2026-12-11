import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/service-page';
import { meta, services } from '@/lib/dossiers';
export const Route = createFileRoute('/debarras-succession')({ head: () => meta(services.succession.label, services.succession.text), component: () => <ServicePage kind="succession" /> });
