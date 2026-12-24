import { LOTS } from './genere';
import type { Bloc } from './types';

const I = '/images/wiki-photos/';
const lots = (id: string): Bloc => ({ t: 'tableau', entetes: ['Lot', 'Chance'], lignes: LOTS[id] });

export const CAISSES: Bloc[] = [
  { t: 'texte', texte: "Les caisses sont au spawn. Clic droit avec la clé en main pour ouvrir, clic droit sans clé pour voir les lots. Les chances ci-dessous sont celles du serveur, arrondies." },
  { t: 'image', src: `${I}menus/crates.webp`, legende: '`/crates` : toutes les caisses et tes clés.', menu: true },
  { t: 'tableau', entetes: ['Clé', 'En jeu', 'Sur la boutique'], lignes: [
    ['Vote', '`/vote`, tutoriel, métiers, VoteParty', 'Non'],
    ['Guerre', 'KOTH, FFA, rangs, métiers, parchemins', '200 Écus'],
    ['Dragon', 'Totem, FFA, tournois, rangs, métiers', '400 Écus'],
    ['Royale', '–', '600 Écus, ou 1 700 les 3'],
    ['Boutique', '–', '900 Écus'],
  ] },
  { t: 'titre', texte: 'Caisse de vote' },
  lots('vote'),
  { t: 'titre', texte: 'Caisse de guerre' },
  lots('guerre'),
  { t: 'titre', texte: 'Caisse du dragon' },
  lots('dragon'),
  { t: 'titre', texte: 'Caisse royale' },
  lots('royale'),
  { t: 'titre', texte: 'Caisse de la boutique' },
  lots('boutique'),
  { t: 'titre', texte: 'La boutique du site' },
  { t: 'texte', texte: "La [boutique](/boutique) se paie en **Écus**. Lie d'abord ton compte avec `/lier <code>` : le code s'affiche sur la page de la boutique, une fois connecté au site. Tes achats arrivent en jeu tout seuls." },
  { t: 'tableau', entetes: ['Article', 'Prix', 'Contenu'], lignes: [
    ['VIP', '750 Écus, à vie', '3 homes, 5 ventes, `/craft`, pseudo doré'],
    ['VIP+', '1 650 Écus, à vie (900 si tu es déjà VIP)', '5 homes, 8 ventes, `/craft`, `/ec`, pseudo cyan'],
    ['ValoPass premium', '500 Écus', 'Les récompenses premium de la saison'],
  ] },
];
