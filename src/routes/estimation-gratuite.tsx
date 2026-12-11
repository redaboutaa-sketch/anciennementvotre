import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/service-page';
import { meta, services } from '@/lib/dossiers';
export const Route = createFileRoute('/estimation-gratuite')({ head: () => meta(services.estimation.label, services.estimation.text), component: () => <ServicePage kind="estimation" /> });
