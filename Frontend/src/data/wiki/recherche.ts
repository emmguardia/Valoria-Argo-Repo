import type { Article, Bloc, Categorie } from './types';

/** Minuscules, sans accents : « siège » se trouve en tapant « siege ». */
export function normaliser(texte: string): string {
  return texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function ancre(titre: string): string {
  return normaliser(titre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const brut = (texte: string) => texte.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

function texteDuBloc(b: Bloc): string {
  switch (b.t) {
    case 'texte':
    case 'titre':
    case 'info':
      return brut(b.texte);
    case 'liste':
      return b.items.map(brut).join(' · ');
    case 'etapes':
      return b.items.map((e) => `${e.titre} : ${brut(e.texte)}`).join(' · ');
    case 'tableau':
      return b.lignes.map((l) => l.map(brut).join(' ')).join(' · ');
    case 'image':
      return brut(b.legende);
    case 'cartes':
      return b.items.map((c) => `${c.titre} : ${brut(c.texte)} ${brut(c.detail ?? '')}`).join(' · ');
    case 'crafts':
      return b.items.map((c) => `Craft ${c.nom}`).join(' · ');
  }
}

interface Entree {
  article: Article;
  categorie: string;
  passages: { titre: string; texte: string; cherche: string }[];
  titre: string;
  resume: string;
}

export interface Resultat {
  article: Article;
  categorie: string;
  section: string;
  extrait: string;
}

export function indexer(categories: Categorie[]): Entree[] {
  return categories.flatMap((c) =>
    c.articles.map((article) => {
      let section = '';
      const passages = article.blocs.map((b) => {
        if (b.t === 'titre') section = b.texte;
        const texte = texteDuBloc(b);
        return { titre: section, texte, cherche: normaliser(`${section} ${texte}`) };
      });
      return { article, categorie: c.titre, passages, titre: normaliser(article.titre), resume: normaliser(article.resume) };
    }),
  );
}

/** Tous les mots doivent être dans l'article ; un mot du titre pèse le plus. */
export function chercher(index: Entree[], requete: string, max = 8): Resultat[] {
  const mots = normaliser(requete).replace(/[^a-z0-9/]+/g, ' ').trim().split(' ').filter(Boolean);
  if (mots.length === 0) return [];
  return index
    .map((e) => {
      let score = 0;
      for (const mot of mots) {
        if (e.titre.includes(mot)) score += 20;
        else if (e.resume.includes(mot)) score += 6;
        else if (e.passages.some((p) => p.cherche.includes(mot))) score += 2;
        else return null;
      }
      const poids = (cherche: string) => mots.filter((m) => cherche.includes(m)).length;
      const passage = e.passages.reduce((a, p) => (poids(p.cherche) > poids(a.cherche) ? p : a), { titre: '', texte: '', cherche: '' });
      return { e, score, passage };
    })
    .filter((r) => r !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map(({ e, passage }) => {
      const debut = Math.max(0, normaliser(passage.texte).indexOf(mots.find((m) => normaliser(passage.texte).includes(m)) ?? '') - 40);
      const extrait = passage.texte ? `${debut > 0 ? '…' : ''}${passage.texte.slice(debut, debut + 130)}${passage.texte.length > debut + 130 ? '…' : ''}` : e.article.resume;
      return { article: e.article, categorie: e.categorie, section: passage.titre, extrait };
    });
}
