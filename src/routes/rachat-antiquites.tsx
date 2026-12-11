import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/service-page';
import { meta, services } from '@/lib/dossiers';
export const Route = createFileRoute('/rachat-antiquites')({ head: () => meta(services.rachat.label, services.rachat.text), component: () => <ServicePage kind="rachat" /> });
