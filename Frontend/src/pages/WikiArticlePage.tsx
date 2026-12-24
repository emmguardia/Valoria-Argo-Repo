import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import SEO from '../components/SEO';
import Blocs from '../components/wiki/Blocs';
import Recherche from '../components/wiki/Recherche';
import { ARTICLES, CATEGORIES, trouver } from '../data/wiki';
import { ancre } from '../data/wiki/recherche';
import NotFoundPage from './NotFoundPage';

function Menu({ actif }: { actif: string }) {
  return CATEGORIES.map((c) => (
    <div key={c.id} className="mb-5">
      <p className="px-3 font-display text-lg text-or">{c.titre}</p>
      <ul className="mt-1">
        {c.articles.map((a) => (
          <li key={a.slug}>
            <Link to={`/wiki/${a.slug}`} aria-current={a.slug === actif ? 'page' : undefined} className={`flex items-center gap-2.5 rounded-xl px-3 py-1.5 font-bold ${a.slug === actif ? 'bg-nuit-700 text-white' : 'text-brume-400 hover:bg-nuit-800 hover:text-white'}`}>
              <a.icone className="h-4 w-4 shrink-0 text-ciel" aria-hidden />
              {a.titre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ));
}

export default function WikiArticlePage() {
  const { slug = '' } = useParams();
  const trouve = trouver(slug);
  if (!trouve) return <NotFoundPage />;
  const { article, categorie } = trouve;
  const rang = ARTICLES.indexOf(article);
  const avant = ARTICLES[rang - 1];
  const apres = ARTICLES[rang + 1];
  const titres = article.blocs.flatMap((b) => (b.t === 'titre' ? [b.texte] : []));

  return (
    <div className="mx-auto grid max-w-[90rem] gap-8 px-4 pt-8 pb-20 text-brume-300 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_13rem]">
      <SEO title={`${article.titre} · Wiki`} description={article.resume} keywords={`${article.titre}, wiki, Valoria, Minecraft, faction`} url={`/wiki/${article.slug}`} image={article.image} />

      <aside className="hidden lg:block">
        <nav aria-label="Articles du wiki" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 [scrollbar-color:var(--color-nuit-700)_transparent] [scrollbar-width:thin]">
          <Menu actif={slug} />
        </nav>
      </aside>

      <main key={slug} className="min-w-0">
        <div className="mb-5 space-y-3">
          <Recherche />
          <details className="carte lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-display text-lg text-white">
              Tous les articles <ChevronDown className="h-5 w-5 text-or" aria-hidden />
            </summary>
            <nav aria-label="Articles du wiki" className="border-t border-ciel/15 px-2 pt-4"><Menu actif={slug} /></nav>
          </details>
        </div>

        <p className="text-sm font-bold text-brume-500">
          <Link to="/wiki" className="hover:text-white">Wiki</Link> › {categorie.titre}
        </p>
        <h1 className="titre-section mt-1 text-4xl sm:text-5xl">{article.titre}</h1>
        <p className="mt-3 text-lg text-brume-200">{article.resume}</p>
        <img src={article.image} alt="" className="mt-6 aspect-[21/9] w-full rounded-2xl border-2 border-ciel/15 object-cover" />

        {titres.length > 2 && (
          <details className="carte mt-6 xl:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-bold text-white">
              Dans cet article <ChevronDown className="h-5 w-5 text-or" aria-hidden />
            </summary>
            <ul className="space-y-2 border-t border-ciel/15 p-4">
              {titres.map((t) => <li key={t}><a href={`#${ancre(t)}`} className="text-ciel hover:underline">{t}</a></li>)}
            </ul>
          </details>
        )}

        <article className="text-[1.05rem]"><Blocs blocs={article.blocs} /></article>

        <nav aria-label="Article précédent et suivant" className="mt-14 grid gap-4 sm:grid-cols-2">
          {avant ? (
            <Link to={`/wiki/${avant.slug}`} className="carte carte-survol flex items-center gap-3 p-4">
              <ArrowLeft className="h-5 w-5 shrink-0 text-or" aria-hidden />
              <span><span className="block text-sm text-brume-500">Précédent</span><span className="font-display text-lg text-white">{avant.titre}</span></span>
            </Link>
          ) : <span className="hidden sm:block" />}
          {apres && (
            <Link to={`/wiki/${apres.slug}`} className="carte carte-survol flex items-center justify-end gap-3 p-4 text-right">
              <span><span className="block text-sm text-brume-500">Suivant</span><span className="font-display text-lg text-white">{apres.titre}</span></span>
              <ArrowRight className="h-5 w-5 shrink-0 text-or" aria-hidden />
            </Link>
          )}
        </nav>
      </main>

      <aside className="hidden xl:block">
        {titres.length > 0 && (
          <nav aria-label="Dans cet article" className="sticky top-28 border-l-2 border-ciel/20 pl-4">
            <p className="font-display text-lg text-white">Dans cet article</p>
            <ul className="mt-2 space-y-2 text-sm">
              {titres.map((t) => <li key={t}><a href={`#${ancre(t)}`} className="text-brume-400 hover:text-ciel">{t}</a></li>)}
            </ul>
          </nav>
        )}
      </aside>
    </div>
  );
}
