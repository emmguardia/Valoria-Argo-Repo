import type { LucideIcon } from 'lucide-react';

// Textes : **gras**, `commande` et [lien](/adresse) sont mis en forme par components/wiki/RichText.
export type Bloc =
  | { t: 'texte'; texte: string }
  | { t: 'titre'; texte: string }
  | { t: 'liste'; items: string[] }
  | { t: 'etapes'; items: { titre: string; texte: string }[] }
  | { t: 'tableau'; entetes: string[]; lignes: string[][] }
  | { t: 'image'; src: string; legende: string; menu?: boolean }
  | { t: 'info'; genre: 'astuce' | 'attention'; texte: string }
  | { t: 'cartes'; items: Carte[]; portrait?: boolean }
  | { t: 'crafts'; items: Craft[] };

export interface Carte {
  titre: string;
  texte: string;
  detail?: string;
  image?: string;
  /** Petite icône (objet) plutôt qu'une photo */
  icone?: boolean;
}

export interface Craft {
  nom: string;
  /** Trois lignes de trois cases : une lettre par objet, un espace pour une case vide */
  motif: [string, string, string];
  cles: Record<string, ObjetId>;
  resultat: { id?: ObjetId; image?: string; nombre?: number };
  note?: string;
}

export interface Article {
  slug: string;
  titre: string;
  resume: string;
  icone: LucideIcon;
  image: string;
  blocs: Bloc[];
}

export interface Categorie {
  id: string;
  titre: string;
  articles: Article[];
}

const blocs = (id: string) => `/images/wiki-photos/blocs/${id}.png`;
const objets = (id: string) => `/images/wiki-photos/objets/${id}.webp`;

/** Objets des grilles de craft : nom affiché et icône. */
export const OBJETS = {
  arc: { nom: 'Arc', src: blocs('bow') },
  chaudron: { nom: 'Chaudron', src: blocs('cauldron') },
  arbalete: { nom: 'Arbalète', src: blocs('crossbow') },
  diamant: { nom: 'Diamant', src: blocs('diamond') },
  blocDiamant: { nom: 'Bloc de diamant', src: blocs('diamond_block') },
  plume: { nom: 'Plume', src: blocs('feather') },
  blocFer: { nom: 'Bloc de fer', src: blocs('iron_block') },
  chaine: { nom: 'Chaîne en fer', src: blocs('iron_chain') },
  laisse: { nom: 'Laisse', src: blocs('lead') },
  cuir: { nom: 'Cuir', src: blocs('leather') },
  netherite: { nom: 'Lingot de netherite', src: blocs('netherite_ingot') },
  buche: { nom: 'Bûche de chêne', src: blocs('oak_log') },
  flecheSpectrale: { nom: 'Flèche spectrale', src: blocs('spectral_arrow') },
  pierre: { nom: 'Pierre', src: blocs('stone') },
  ficelle: { nom: 'Ficelle', src: blocs('string') },
  tnt: { nom: 'TNT', src: blocs('tnt') },
  crochet: { nom: 'Crochet', src: blocs('tripwire_hook') },
  fragmentSouverain: { nom: 'Fragment du Souverain', src: objets('fragment_souverain') },
  fragmentSamourai: { nom: 'Fragment du Samouraï', src: objets('fragment_samourai') },
  fragmentChevalier: { nom: 'Fragment du Chevalier', src: objets('fragment_chevalier') },
  fragmentPaladin: { nom: 'Fragment du Paladin', src: objets('fragment_paladin') },
  visiere: { nom: 'Visière creuse', src: objets('masque_azteque') },
  sceptre: { nom: 'Sceptre brisé', src: objets('sceptre_brise') },
  sabreSamourai: { nom: 'Sabre du Samouraï', src: objets('sabre_samourai') },
  epeeChevalier: { nom: 'Épée du Chevalier', src: objets('epee_chevalier') },
  lameSouverain: { nom: 'Lame du Souverain', src: objets('lame_souverain') },
  dynamite: { nom: 'Dynamite', src: objets('dynamite') },
  boulet: { nom: 'Boulet explosif', src: objets('boulet_catapulte') },
  carreau: { nom: 'Carreau de baliste', src: objets('carreau_baliste') },
  catapulte: { nom: 'Catapulte', src: objets('catapulte') },
  belier: { nom: 'Bélier', src: objets('belier') },
  baliste: { nom: 'Baliste', src: objets('baliste') },
  arcBaliste: { nom: 'Arc de baliste', src: objets('arc_baliste') },
  futBaliste: { nom: 'Fût de baliste', src: objets('fut_baliste') },
  piedBaliste: { nom: 'Pied de baliste', src: objets('socle_baliste') },
  toitBelier: { nom: 'Toit de bélier', src: objets('toit_belier') },
  troncBelier: { nom: 'Tronc de bélier', src: objets('tronc_belier') },
  chassisBelier: { nom: 'Châssis de bélier', src: objets('chassis_belier') },
  rouesBelier: { nom: 'Roues de bélier', src: objets('roues_belier') },
  brasCatapulte: { nom: 'Bras de catapulte', src: objets('bras_catapulte') },
  treuilCatapulte: { nom: 'Treuil de catapulte', src: objets('treuil_catapulte') },
  chassisCatapulte: { nom: 'Châssis de catapulte', src: objets('chassis_catapulte') },
  rouesCatapulte: { nom: 'Roues de catapulte', src: objets('roues_catapulte') },
} as const;

export type ObjetId = keyof typeof OBJETS;
