import { AVENTURE } from './aventure';
import { DEBUTER } from './debuter';
import { GUERRE } from './guerre';
import { PROGRESSER } from './progresser';
import type { Article, Categorie } from './types';

// Les chiffres viennent de la configuration du serveur (dépôt Valoria_serveur) : les mettre à jour ici quand elle change.
// Photos : le site les garde un an en cache. Pour en remplacer une, renommer le fichier, ou le dossier wiki-photos si beaucoup changent.
export const CATEGORIES: Categorie[] = [DEBUTER, GUERRE, PROGRESSER, AVENTURE];

export const POPULAIRES = ['debuter', 'factions', 'sieges', 'nuit-du-roi', 'engins', 'metiers', 'armures', 'commandes'];

export const ARTICLES: Article[] = CATEGORIES.flatMap((c) => c.articles);

export function trouver(slug: string): { article: Article; categorie: Categorie } | null {
  for (const categorie of CATEGORIES) {
    const article = categorie.articles.find((a) => a.slug === slug);
    if (article) return { article, categorie };
  }
  return null;
}
