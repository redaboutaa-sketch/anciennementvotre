import { z } from 'zod';
export const services = {
  estimation: { label: 'Estimation gratuite', path: '/estimation-gratuite', text: 'Obtenir un premier avis sur un objet, plusieurs pièces ou une collection.' },
  rachat: { label: 'Rachat d’antiquités', path: '/rachat-antiquites', text: 'Proposer à la vente un meuble ancien, un tableau, un bijou ou plusieurs pièces.' },
  brocante: { label: 'Brocante et objets vintage', path: '/brocante-vintage', text: 'Proposer des objets vintage, un lot de brocante ou une collection.' },
  succession: { label: 'Débarras de succession', path: '/debarras-succession', text: 'Faire examiner le contenu d’un logement et demander un débarras partiel ou complet.' },
} as const;
export type Kind = keyof typeof services;
export const serviceKinds = ['estimation', 'rachat', 'brocante', 'succession'] as const;
/** Libellés de tous les dossiers, y compris les anciens types conservés tels quels. */
export const kinds: Record<string, string> = {
  estimation: services.estimation.label, rachat: services.rachat.label, brocante: services.brocante.label, succession: services.succession.label,
  objet: 'Faire estimer un objet (ancien formulaire)', lot: 'Proposer un lot à la vente (ancien formulaire)', debarras: 'Débarras de succession (ancien formulaire)',
};
export const statuses = ['Nouveau','À examiner','Informations demandées','Rendez-vous proposé','Proposition de rachat','Terminé','Sans suite'] as const;
export const replyOptions = { whatsapp: 'WhatsApp', phone: 'Téléphone', email: 'E-mail' } as const;
export type Reply = keyof typeof replyOptions;
export const estimationScopes = ['Un objet', 'Plusieurs pièces', 'Une collection'];
export const brocanteScopes = ['Une pièce', 'Un lot', 'Une collection'];
export const estimationCategories = ['Meuble', 'Tableau', 'Bijou', 'Horlogerie', 'Argenterie', 'Porcelaine', 'Je ne sais pas'];
export const brocanteCategories = ['Mobilier vintage', 'Luminaires', 'Vaisselle', 'Décoration', 'Livres et papiers', 'Jouets anciens', 'Textiles', 'Autre'];
export const successionTypes = ['Estimer certains biens', 'Débarras partiel', 'Débarras complet', 'Estimation et débarras'];
export const UNKNOWN = 'Je ne sais pas encore';
export const TO_SPECIFY = 'Quantité à préciser';
const text = (max: number) => z.string().trim().max(max).default('');
export const detailSchema = z.object({
  scope: text(100), categories: text(400), category: text(200), description: text(3000), dimensions: text(200), signature: text(200), condition: text(200), provenance: text(300),
  quantity: text(100), price: text(100), successionType: text(100), housing: text(100), rooms: text(500), access: text(1000), volume: text(300), date: text(30), address: text(300),
});
export type Details = z.infer<typeof detailSchema>;
export const blankDetails: Details = detailSchema.parse({});
export const detailLabels: Record<string, string> = { scope: 'Nature de la demande', categories: 'Catégories', category: 'Ce que vous souhaitez vendre', description: 'Description', dimensions: 'Dimensions', signature: 'Signature ou poinçon', condition: 'État', provenance: 'Provenance', quantity: 'Quantité', price: 'Prix souhaité', successionType: 'Prestation', housing: 'Logement', rooms: 'Pièces concernées', access: 'Accès', volume: 'Volume', date: 'Date souhaitée', address: 'Adresse' };
/** Retourne le premier champ obligatoire manquant pour l’étape « Votre demande ». */
export function detailError(kind: Kind, d: Details, town: string): string | null {
  if (kind === 'estimation') { if (!d.scope) return 'Indiquez s’il s’agit d’un objet, de plusieurs pièces ou d’une collection.'; if (!d.categories) return 'Choisissez au moins une catégorie.'; if (!d.description) return 'Ajoutez une courte description.'; }
  if (kind === 'rachat') { if (!d.category) return 'Indiquez ce que vous souhaitez vendre.'; if (!d.quantity) return 'Indiquez la quantité approximative.'; if (!d.description) return 'Ajoutez une courte description.'; }
  if (kind === 'brocante') { if (!d.scope) return 'Indiquez s’il s’agit d’une pièce, d’un lot ou d’une collection.'; if (!d.categories) return 'Choisissez au moins une catégorie.'; if (!d.quantity) return 'Indiquez la quantité ou choisissez « Quantité à préciser ».'; }
  if (kind === 'succession') { if (!d.successionType) return 'Choisissez la prestation souhaitée.'; if (!d.housing) return 'Indiquez le type de logement.'; if (!town.trim()) return 'Indiquez la commune.'; if (!d.rooms) return 'Indiquez les pièces concernées.'; if (!d.volume) return 'Indiquez le volume ou choisissez « Je ne sais pas encore ».'; if (!d.access) return 'Indiquez l’accès ou choisissez « Je ne sais pas encore ».'; }
  return null;
}
export const requestSchema = z.object({
  key: z.uuid(), kind: z.enum(serviceKinds), name: text(100).pipe(z.string().min(1, 'Indiquez votre nom.')), town: text(100).pipe(z.string().min(1, 'Indiquez votre commune.')),
  phone: text(30).refine(v => !v || /^[+\d\s().-]{6,30}$/.test(v), 'Vérifiez votre numéro de téléphone.'), email: text(255).refine(v => !v || z.email().safeParse(v).success, 'Vérifiez votre adresse e-mail.'),
  reply: z.enum(['whatsapp', 'phone', 'email'], { message: 'Choisissez comment recevoir notre réponse.' }), details: detailSchema, website: z.string().max(0),
}).superRefine((v, ctx) => {
  if ((v.reply === 'whatsapp' || v.reply === 'phone') && !v.phone) ctx.addIssue({ code: 'custom', message: 'Indiquez votre numéro de téléphone pour recevoir notre réponse.', path: ['phone'] });
  if (v.reply === 'email' && !v.email) ctx.addIssue({ code: 'custom', message: 'Indiquez votre adresse e-mail pour recevoir notre réponse.', path: ['email'] });
  const err = detailError(v.kind, v.details, v.town); if (err) ctx.addIssue({ code: 'custom', message: err, path: ['details'] });
});
export const photosRequired = (kind: Kind) => kind !== 'succession';
export const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_PHOTOS = 6, MAX_PHOTO = 8 * 1024 * 1024, MAX_TOTAL = 16 * 1024 * 1024;
export function isHeic(f: { type: string; name?: string }) { return /hei[cf]/i.test(f.type) || /\.hei[cf]$/i.test(f.name ?? ''); }
/** Raison du refus d’une photo, ou null si elle est acceptée. */
export function photoProblem(f: { size: number; type: string; name?: string }): string | null {
  if (isHeic(f)) return 'est au format HEIC, que nous ne pouvons pas lire. Sur iPhone, choisissez la photo depuis « Choisir dans la galerie » ou réglez Réglages › Appareil photo › Formats sur « Le plus compatible », puis ajoutez-la de nouveau.';
  if (!acceptedTypes.includes(f.type)) return 'n’est pas une photo JPG, PNG ou WebP. Remplacez-la par une photo de ce format.';
  if (f.size === 0 || f.size > MAX_PHOTO) return 'dépasse 8 Mo. Prenez-la de nouveau ou envoyez une version plus légère.';
  return null;
}
export function validatePhotos(kind: Kind, files: { size: number; type: string; name?: string }[]) {
  if (photosRequired(kind) && files.length === 0) throw new Error('Ajoutez au moins une photo.');
  if (files.length > MAX_PHOTOS) throw new Error('Vous pouvez joindre jusqu’à 6 photos.');
  if (files.some(f => photoProblem(f))) throw new Error('Une photo n’est pas acceptée : utilisez des photos JPG, PNG ou WebP de moins de 8 Mo.');
  if (files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL) throw new Error('Les photos ne doivent pas dépasser 16 Mo au total.');
}
export function meta(title: string, description: string) { return { meta: [{ title: `${title} — Anciennement vôtre` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — Anciennement vôtre` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
