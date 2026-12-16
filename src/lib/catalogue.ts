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

export type LoupePoint = { label: string; x: number; y: number };

export type ObjectFamily = {
  id: string;
  name: string;
  short: string;
  /** Exemples de ce que nous rachetons dans la famille. */
  buys: string;
  /** Trois indices regardés en premier. */
  chips: string[];
  image: string;
  examine: string;
  photos: string;
  /** Détails visés par la loupe, en pourcentage de l’image. */
  points: LoupePoint[];
  /** Mots simples qui mènent à la famille dans la recherche. */
  keywords: string[];
};

export const objectFamilies: ObjectFamily[] = [
  { id: 'bijoux', name: 'Bijoux & or', short: 'Bijoux anciens, métaux précieux et petites pièces.', buys: 'Bagues, colliers, broches, bracelets, chaînes, médailles, pièces en or ou en platine, bijoux cassés ou dépareillés.', chips: ['Poinçon', 'Poids et métal', 'Pierres'], image: bijoux.url, examine: 'Le poinçon, le métal, le poids, les pierres, l’époque et l’état du bijou.', photos: 'Une vue d’ensemble, le fermoir ou l’intérieur de l’anneau pour le poinçon, et les éventuelles pierres de près.', points: [{ label: 'Les pierres', x: 50, y: 50 }, { label: 'La monture', x: 24, y: 42 }, { label: 'Le travail de l’or', x: 52, y: 80 }], keywords: ['bijou', 'bague', 'collier', 'broche', 'bracelet', 'chaine', 'pendentif', 'alliance', 'boucle', 'platine', 'diamant', 'or'] },
  { id: 'montres', name: 'Montres & horlogerie', short: 'Montres, pendules, horloges et mécanismes anciens.', buys: 'Montres-bracelets, montres de poche, pendules de cheminée, cartels, horloges comtoises, réveils de voyage, mouvements seuls.', chips: ['Marque et cadran', 'Mouvement', 'État de marche'], image: montres.url, examine: 'La marque, le mouvement, la signature du cadran, l’état de marche, le boîtier et la présence de la clé ou du balancier.', photos: 'Le cadran, le dos, le mouvement si le boîtier s’ouvre, et les marques visibles.', points: [{ label: 'Le cadran', x: 50, y: 58 }, { label: 'Les aiguilles', x: 44, y: 50 }, { label: 'La bélière', x: 50, y: 17 }], keywords: ['montre', 'pendule', 'horloge', 'cartel', 'reveil', 'comtoise', 'gousset', 'carillon', 'mouvement'] },
  { id: 'argenterie', name: 'Argenterie', short: 'Objets en argent, couverts, plats et arts de la table.', buys: 'Ménagères, couverts dépareillés, plats, timbales, cafetières, chandeliers, pièces en métal argenté ou en argent massif.', chips: ['Poinçon', 'Poids', 'Orfèvre'], image: argenterie.url, examine: 'Le poinçon (Minerve, tête de vieillard, marques étrangères), le poids, l’orfèvre et l’état des pièces.', photos: 'La pièce entière, les poinçons en gros plan et les éventuelles bosses.', points: [{ label: 'Le poinçon', x: 48, y: 30 }, { label: 'Le décor', x: 45, y: 60 }, { label: 'Le manche', x: 76, y: 38 }], keywords: ['argent', 'couvert', 'menagere', 'plat', 'timbale', 'cafetiere', 'chandelier', 'theiere', 'fourchette', 'cuillere', 'louche'] },
  { id: 'porcelaine', name: 'Porcelaine & cristal', short: 'Services, vases, verrerie et pièces décoratives.', buys: 'Services de table, vases, assiettes décoratives, verres et carafes en cristal, faïences anciennes, biscuits.', chips: ['Marque sous la pièce', 'Décor', 'Éclats et fêles'], image: porcelaine.url, examine: 'La marque sous la pièce, la manufacture, la finesse du décor, l’absence d’éclats et de fêles, le nombre de pièces du service.', photos: 'La pièce entière, la marque sous la base et les éclats ou fêles.', points: [{ label: 'Le décor peint', x: 50, y: 52 }, { label: 'La monture dorée', x: 50, y: 20 }, { label: 'Le pied', x: 50, y: 86 }], keywords: ['porcelaine', 'vase', 'assiette', 'verre', 'carafe', 'cristal', 'faience', 'biscuit', 'service', 'tasse', 'limoges', 'sevres', 'baccarat'] },
  { id: 'tableaux', name: 'Tableaux & miroirs', short: 'Peintures, cadres, estampes et miroirs anciens.', buys: 'Huiles sur toile, aquarelles, gravures, dessins, cadres dorés, miroirs anciens, trumeaux.', chips: ['Signature', 'Technique', 'Dimensions'], image: tableaux.url, examine: 'La signature, la technique, les dimensions, l’état de la toile ou de la glace, le cadre et le dos de l’œuvre.', photos: 'Le recto, le verso, la signature et les détails de la matière.', points: [{ label: 'Le fronton', x: 50, y: 12 }, { label: 'La glace', x: 50, y: 55 }, { label: 'La dorure du cadre', x: 22, y: 60 }], keywords: ['tableau', 'huile', 'aquarelle', 'gravure', 'dessin', 'cadre', 'miroir', 'trumeau', 'peinture', 'toile', 'lithographie'] },
  { id: 'monnaies', name: 'Monnaies & collections', short: 'Pièces, médailles, jouets anciens et collections diverses.', buys: 'Pièces de monnaie, billets, médailles, jouets en tôle, trains, poupées, cartes postales, timbres, objets militaria.', chips: ['État de conservation', 'Rareté', 'Boîtes d’origine'], image: monnaies.url, examine: 'L’état de conservation, la rareté, la complétude d’une collection et la présence des boîtes d’origine.', photos: 'Une vue d’ensemble de la collection, puis quelques pièces de près, recto et verso.', points: [{ label: 'L’effigie', x: 55, y: 48 }, { label: 'La légende', x: 24, y: 52 }, { label: 'La signature du graveur', x: 46, y: 78 }], keywords: ['piece', 'monnaie', 'billet', 'medaille', 'jouet', 'train', 'poupee', 'carte', 'timbre', 'militaria', 'napoleon', 'louis'] },
  { id: 'sculptures', name: 'Sculptures & bronzes', short: 'Bronzes, sculptures, objets d’art et décoration.', buys: 'Bronzes signés, régules, sculptures en marbre ou en bois, statuettes, objets d’art décoratif.', chips: ['Signature ou cachet', 'Matière', 'Patine'], image: sculptures.url, examine: 'La signature ou le cachet de fondeur, la matière réelle, la patine, les dimensions et l’état.', photos: 'Plusieurs angles, la base, la signature et les détails de la patine.', points: [{ label: 'Le modelé', x: 50, y: 38 }, { label: 'La patine', x: 36, y: 62 }, { label: 'La terrasse signée', x: 55, y: 84 }], keywords: ['bronze', 'regule', 'sculpture', 'statuette', 'marbre', 'statue', 'buste'] },
  { id: 'curiosites', name: 'Curiosités & vintage', short: 'Objets techniques, curiosités et pièces vintage.', buys: 'Téléphones anciens, phonographes, appareils photo, objets scientifiques, outillage ancien, luminaires et mobilier vintage.', chips: ['Époque', 'Marque', 'Fonctionnement'], image: curiosites.url, examine: 'L’époque, la marque, la rareté, l’état de fonctionnement et la présence des accessoires.', photos: 'Une vue d’ensemble, les détails singuliers et les marques éventuelles.', points: [{ label: 'Le pavillon', x: 34, y: 28 }, { label: 'Le plateau', x: 52, y: 66 }, { label: 'La caisse', x: 44, y: 86 }], keywords: ['telephone', 'phonographe', 'gramophone', 'appareil', 'scientifique', 'outil', 'luminaire', 'lampe', 'radio', 'vintage', 'disque', 'machine', 'microscope'] },
];

export const familyById = (id: string) => objectFamilies.find((family) => family.id === id) ?? objectFamilies[0]!;

/** Exemples défilant sous les huit familles de l’accueil. */
export const exampleObjects = ['Bagues et alliances', 'Montres de poche', 'Ménagères en argent', 'Services en porcelaine', 'Huiles sur toile', 'Aquarelles', 'Gravures', 'Pièces de monnaie', 'Billets', 'Médailles', 'Bronzes signés', 'Régules', 'Sculptures en marbre ou en bois', 'Téléphones anciens', 'Phonographes', 'Appareils photo'];

const ignoredWords = new Set(['une', 'des', 'les', 'mon', 'mes', 'vieux', 'vieille', 'ancien', 'ancienne', 'anciens', 'anciennes', 'avec', 'pour', 'dans']);
const plain = (value: string) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Familles dans lesquelles regarder pour les mots saisis par le visiteur. */
export function suggestFamilies(query: string): ObjectFamily[] {
  const words = plain(query).split(/[^a-z]+/).filter((word) => (word.length >= 3 || word === 'or') && !ignoredWords.has(word));
  if (!words.length) return [];
  return objectFamilies.filter((family) => words.some((word) => family.keywords.some((keyword) => (word === 'or' || keyword === 'or' ? word === keyword : word.startsWith(keyword) || keyword.startsWith(word)))));
}

export const processSteps = [
  { title: 'Premier contact', text: 'Vous nous appelez, envoyez un email ou transmettez quelques photos par WhatsApp. Ce premier échange est gratuit et sans engagement.', image: premierContact.url },
  { title: 'Estimation', text: 'Nous échangeons sur les objets, leur état et leur provenance afin d’évaluer leur intérêt. Pour un lot, un meuble ou une maison, une visite sur place peut être envisagée dans la métropole lilloise.', image: estimationPhotos.url },
  { title: 'Proposition', text: 'En cas de rachat, une proposition vous est faite selon la nature des biens examinés. Vous restez libre de l’accepter ou non.', image: proposition.url },
  { title: 'Enlèvement', text: 'Pour une succession ou un débarras, l’organisation est définie avec vous selon le volume, l’accès au logement et le calendrier.', image: enlevement.url },
];

/** Communes desservies, placées sur la carte autour de Loos. */
export const cities = [
  { name: 'Loos', lat: 50.6098, lon: 3.0144, side: 'below' },
  { name: 'Lille', lat: 50.6292, lon: 3.0573, side: 'right' },
  { name: 'Haubourdin', lat: 50.609, lon: 2.987, side: 'left' },
  { name: 'Lambersart', lat: 50.65, lon: 3.025, side: 'left' },
  { name: 'La Madeleine', lat: 50.655, lon: 3.071, side: 'right' },
  { name: 'Marcq-en-Barœul', lat: 50.676, lon: 3.097, side: 'left' },
  { name: 'Wattignies', lat: 50.586, lon: 3.044, side: 'right' },
  { name: 'Seclin', lat: 50.548, lon: 3.03, side: 'right' },
  { name: 'Villeneuve-d’Ascq', lat: 50.623, lon: 3.144, side: 'left' },
  { name: 'Roubaix', lat: 50.691, lon: 3.174, side: 'left' },
  { name: 'Tourcoing', lat: 50.723, lon: 3.161, side: 'left' },
  { name: 'Armentières', lat: 50.687, lon: 2.881, side: 'right' },
] as const;
