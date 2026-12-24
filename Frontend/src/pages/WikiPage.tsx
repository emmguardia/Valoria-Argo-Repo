import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Recherche from '../components/wiki/Recherche';
import { CATEGORIES, POPULAIRES, trouver } from '../data/wiki';
import { DISCORD_URL } from '../data/site';

export default function WikiPage() {
  return (
    <main className="pb-20 text-brume-300">
      <SEO
        title="Wiki"
        description="Le wiki de Valoria : débuter, factions, nations, sièges, engins, métiers, rangs, armures, events, caisses et toutes les commandes, en images."
        keywords="wiki, Valoria, Minecraft, guide, faction, siège, nations, métiers, commandes"
        url="/wiki"
        image="/images/wiki-photos/spawn-haut2.webp"
      />
      <section className="relative isolate z-10">
        <img src="/images/wiki-photos/spawn-haut2.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-nuit-900/60 via-nuit-900/75 to-nuit-900" />
        <div className="mx-auto max-w-3xl px-4 pt-14 pb-12 text-center sm:pt-20">
          <p className="kicker">Documentation</p>
          <h1 className="titre-section mt-2 text-5xl sm:text-6xl">Wiki de Valoria</h1>
          <p className="mx-auto mt-4 mb-8 max-w-xl text-lg text-brume-200">Tout le serveur expliqué, en images. Cherche un mot ou choisis un article.</p>
          <Recherche grand />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="titre-section text-3xl">Les plus utiles</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAIRES.map((slug) => trouver(slug)).map((r) => r && (
            <Link key={r.article.slug} to={`/wiki/${r.article.slug}`} className="carte carte-survol overflow-hidden">
              <img src={r.article.image} alt="" className="aspect-video w-full object-cover" />
              <div className="p-4">
                <h3 className="font-display text-xl text-white">{r.article.titre}</h3>
                <p className="mt-1 text-sm text-brume-400">{r.article.resume}</p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="titre-section mt-14 text-3xl">Toutes les catégories</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {CATEGORIES.map((c) => (
            <section key={c.id} className="carte p-5">
              <h3 className="font-display text-2xl text-or">{c.titre}</h3>
              <ul className="mt-3 space-y-1">
                {c.articles.map((a) => (
                  <li key={a.slug}>
                    <Link to={`/wiki/${a.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-nuit-700">
                      <a.icone className="h-5 w-5 shrink-0 text-ciel" aria-hidden />
                      <span className="font-bold text-white">{a.titre}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="carte mt-12 flex flex-wrap items-center justify-between gap-5 p-6">
          <div>
            <h2 className="font-display text-2xl text-white">Une question sans réponse ?</h2>
            <p className="mt-1">Pose-la sur le Discord : elle finira peut-être dans le wiki.</p>
          </div>
          <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="btn-3d btn-or"><MessageCircle className="h-5 w-5" /> Le Discord</a>
        </div>
      </div>
    </main>
  );
}
