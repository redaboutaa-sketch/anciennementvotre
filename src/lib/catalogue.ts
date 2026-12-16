import bijoux from '@/assets/bijoux.png.asset.json';
import montres from '@/assets/montres.png.asset.json';
import argenterie from '@/assets/argenterie.png.asset.json';
import porcelaine from '@/assets/porcelaine.png.asset.json';
import tableaux from '@/assets/tableaux.png.asset.json';
import monnaies from '@/assets/monnaies.png.asset.json';
import sculptures from '@/assets/sculptures.png.asset.json';
import curiosites from '@/assets/curiosites.png.asset.json';
import premierContact from '@/assets/premier-contact.png.asset.json';
import estimationPhotos from '@/assets/estimation-photos.png.asset.json';
import proposition from '@/assets/proposition.png.asset.json';
import enlevement from '@/assets/enlevement.png.asset.json';

export type ObjectFamily = {
  id: string;
  name: string;
  short: string;
  description: string;
  image: string;
  examine: string;
  photos: string;
};

export const objectFamilies: ObjectFamily[] = [
  { id: 'bijoux', name: 'Bijoux & or', short: 'Poinçon, poids et métal', description: 'Bijoux anciens, métaux précieux, montres de gousset et petites pièces.', image: bijoux.url, examine: 'Les poinçons, le métal, le poids, les pierres, l’époque et l’état du bijou.', photos: 'Une vue d’ensemble, le fermoir, les poinçons et les éventuels défauts.' },
  { id: 'montres', name: 'Montres & horlogerie', short: 'Marque, cadran et mouvement', description: 'Montres anciennes, pendules, horloges et pièces d’horlogerie.', image: montres.url, examine: 'La marque, le cadran, le mouvement, les signatures et le fonctionnement.', photos: 'Le cadran, le dos, le mouvement si possible et les marques visibles.' },
  { id: 'argenterie', name: 'Argenterie', short: 'Poinçon, poids et orfèvre', description: 'Couverts, services, plateaux et objets en argent ou métal argenté.', image: argenterie.url, examine: 'Les poinçons, l’orfèvre, le poids, l’époque et l’état général.', photos: 'La pièce entière, les poinçons en gros plan et les éventuelles bosses.' },
  { id: 'porcelaine', name: 'Porcelaine & cristal', short: 'Marque, décor et état', description: 'Services, vases, verrerie et pièces décoratives en porcelaine ou cristal.', image: porcelaine.url, examine: 'La manufacture, la marque, le décor, la finesse et les restaurations.', photos: 'La pièce entière, la marque sous la base et les éclats ou fêles.' },
  { id: 'tableaux', name: 'Tableaux & miroirs', short: 'Signature et dimensions', description: 'Tableaux, cadres anciens, miroirs et œuvres sur papier.', image: tableaux.url, examine: 'La signature, la technique, le cadre, les dimensions et la provenance.', photos: 'Le recto, le verso, la signature et les détails de la matière.' },
  { id: 'monnaies', name: 'Monnaies & collections', short: 'Date et état de conservation', description: 'Monnaies, médailles et collections constituées au fil du temps.', image: monnaies.url, examine: 'La date, l’atelier, la rareté, le métal et l’état de conservation.', photos: 'Le recto et le revers de quelques pièces représentatives, sans les nettoyer.' },
  { id: 'sculptures', name: 'Sculptures & bronzes', short: 'Signature, fonte et patine', description: 'Bronzes, sculptures, objets d’art et pièces décoratives.', image: sculptures.url, examine: 'La signature, la fonte, la patine, le sujet et les éventuelles restaurations.', photos: 'Plusieurs angles, la base, la signature et les détails de la patine.' },
  { id: 'curiosites', name: 'Curiosités & vintage', short: 'Objets singuliers et époque', description: 'Objets de collection, curiosités, mobilier et pièces vintage.', image: curiosites.url, examine: 'L’époque, l’usage, la rareté, la provenance et l’état de l’objet.', photos: 'Une vue d’ensemble, les détails singuliers et les marques éventuelles.' },
];

export const familyById = (id: string) => objectFamilies.find((family) => family.id === id) ?? objectFamilies[0]!;

export const processSteps = [
  { title: 'Premier contact', text: 'Envoyez quelques photos par WhatsApp ou avec le formulaire. Ce premier échange est gratuit et sans engagement.', image: premierContact.url },
  { title: 'Estimation', text: 'Nous regardons les objets, leur état et leur provenance afin de vous donner un premier avis.', image: estimationPhotos.url },
  { title: 'Proposition', text: 'Si l’objet nous intéresse, une proposition claire vous est faite. Vous restez libre de l’accepter ou non.', image: proposition.url },
  { title: 'Enlèvement', text: 'Pour une succession ou un débarras, nous convenons ensemble de l’organisation et du calendrier.', image: enlevement.url },
];
