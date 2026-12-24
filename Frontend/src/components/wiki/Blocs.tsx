import { useRef } from 'react';
import { ArrowRight, Lightbulb, TriangleAlert, X } from 'lucide-react';
import type { Bloc, Carte, Craft } from '../../data/wiki/types';
import { OBJETS } from '../../data/wiki/types';
import { ancre } from '../../data/wiki/recherche';
import RichText from './RichText';

function Photo({ src, legende, menu }: { src: string; legende: string; menu?: boolean }) {
  const grand = useRef<HTMLDialogElement>(null);
  const alt = legende.replace(/\*\*|`/g, '');
  return (
    <figure className="my-6">
      <button type="button" onClick={() => grand.current?.showModal()} className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border-2 border-ciel/15 bg-nuit-950 hover:border-or/55" aria-label={`Agrandir : ${alt}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className={menu ? 'mx-auto max-h-[30rem] w-auto max-w-full' : 'aspect-video w-full object-cover'} />
      </button>
      <figcaption className="mt-2 text-center text-sm text-brume-500"><RichText>{legende}</RichText></figcaption>
      <dialog ref={grand} onClick={() => grand.current?.close()} className="m-auto max-h-[96vh] max-w-[96vw] cursor-zoom-out overflow-hidden rounded-2xl bg-nuit-950 p-0 backdrop:bg-black/85">
        <img src={src} alt={alt} loading="lazy" className="max-h-[96vh] w-auto max-w-full" />
        <button type="button" aria-label="Fermer" className="absolute right-3 top-3 rounded-full bg-nuit-900/90 p-2 text-white"><X className="h-5 w-5" /></button>
      </dialog>
    </figure>
  );
}

function Case({ id }: { id?: keyof typeof OBJETS }) {
  const objet = id && OBJETS[id];
  return (
    <span className="flex aspect-square items-center justify-center rounded-lg border-2 border-nuit-950 bg-nuit-700/70 p-1.5" title={objet?.nom}>
      {objet && <img src={objet.src} alt={objet.nom} loading="lazy" className="h-full w-full object-contain [image-rendering:pixelated]" />}
    </span>
  );
}

function GrilleCraft({ craft }: { craft: Craft }) {
  const { id, image, nombre = 1 } = craft.resultat;
  const quantites = new Map<string, number>();
  for (const c of craft.motif.join('')) if (c !== ' ') quantites.set(c, (quantites.get(c) ?? 0) + 1);
  return (
    <div className="carte p-4">
      <h3 className="font-display text-lg text-white">{craft.nom}</h3>
      <div className="mt-3 flex items-center gap-3">
        <div className="grid w-40 shrink-0 grid-cols-3 gap-1">
          {craft.motif.flatMap((ligne, y) => [...ligne.padEnd(3)].map((c, x) => <Case key={`${x}-${y}`} id={craft.cles[c]} />))}
        </div>
        <ArrowRight className="h-6 w-6 shrink-0 text-or" aria-hidden />
        <div className="relative h-20 w-20 shrink-0 rounded-xl border-2 border-or/50 bg-nuit-950 p-2">
          <img src={image ?? (id && OBJETS[id].src)} alt={craft.nom} loading="lazy" className={image ? 'h-full w-full rounded-lg object-cover object-top' : 'h-full w-full object-contain [image-rendering:pixelated]'} />
          {nombre > 1 && <span className="absolute bottom-0.5 right-1.5 font-display text-lg text-white">{nombre}</span>}
        </div>
      </div>
      <p className="mt-3 text-sm text-brume-400">
        {[...quantites].map(([c, n]) => `${n} × ${OBJETS[craft.cles[c]].nom}`).join(', ')}
        {craft.note && <span className="mt-1 block text-brume-500">{craft.note}</span>}
      </p>
    </div>
  );
}

function Cartes({ items, portrait }: { items: Carte[]; portrait?: boolean }) {
  return (
    <div className={`my-6 grid gap-4 ${portrait ? 'grid-cols-2 xl:grid-cols-4' : 'sm:grid-cols-2'}`}>
      {items.map((c) => (
        <div key={c.titre} className={`carte overflow-hidden ${c.icone ? 'flex gap-4 p-4' : ''}`}>
          {c.image && <img src={c.image} alt="" loading="lazy" className={c.icone ? 'h-16 w-16 shrink-0 object-contain' : portrait ? 'aspect-[2/3] w-full object-cover' : 'aspect-[10/9] w-full object-cover'} />}
          <div className={c.icone ? 'min-w-0' : 'p-4'}>
            <h3 className="font-display text-lg text-white">{c.titre}</h3>
            <p className="mt-1 text-brume-300"><RichText>{c.texte}</RichText></p>
            {c.detail && <p className="mt-2 text-sm text-brume-400"><RichText>{c.detail}</RichText></p>}
          </div>
        </div>
      ))}
    </div>
  );
}

function UnBloc({ bloc }: { bloc: Bloc }) {
  switch (bloc.t) {
    case 'texte':
      return <p className="my-4 leading-relaxed"><RichText>{bloc.texte}</RichText></p>;
    case 'titre':
      return <h2 id={ancre(bloc.texte)} className="mt-12 mb-3 scroll-mt-28 font-display text-2xl text-white sm:text-3xl">{bloc.texte}</h2>;
    case 'liste':
      return (
        <ul className="my-4 list-disc space-y-2 pl-6 leading-relaxed marker:text-or">
          {bloc.items.map((texte) => <li key={texte}><RichText>{texte}</RichText></li>)}
        </ul>
      );
    case 'etapes':
      return (
        <ol className="my-6 space-y-3">
          {bloc.items.map((e, i) => (
            <li key={e.titre} className="carte flex gap-4 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-or font-display text-lg text-encre">{i + 1}</span>
              <div className="min-w-0">
                <h3 className="font-display text-lg text-white">{e.titre}</h3>
                <p className="mt-0.5 leading-relaxed"><RichText>{e.texte}</RichText></p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'tableau':
      return (
        <div className="my-6 overflow-x-auto rounded-2xl border-2 border-ciel/15" tabIndex={0} role="region" aria-label={bloc.entetes.join(', ')}>
          <table className="w-full text-left text-[0.95rem]">
            <thead className="bg-nuit-700 text-white">
              <tr>{bloc.entetes.map((e) => <th key={e} scope="col" className="px-4 py-2.5 font-extrabold">{e}</th>)}</tr>
            </thead>
            <tbody>
              {bloc.lignes.map((l) => (
                <tr key={l.join('|')} className="border-t border-ciel/10 odd:bg-nuit-800/60">
                  {l.map((cellule, i) => <td key={i} className={`px-4 py-2.5 align-top ${i === 0 ? 'font-bold text-white' : ''}`}><RichText>{cellule}</RichText></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'image':
      return <Photo src={bloc.src} legende={bloc.legende} menu={bloc.menu} />;
    case 'info': {
      const attention = bloc.genre === 'attention';
      const Icone = attention ? TriangleAlert : Lightbulb;
      return (
        <div className={`my-6 flex gap-3 rounded-2xl border-2 p-4 ${attention ? 'border-red-400/40 bg-red-500/10' : 'border-ciel/30 bg-ciel/10'}`}>
          <Icone className={`mt-0.5 h-5 w-5 shrink-0 ${attention ? 'text-red-300' : 'text-ciel'}`} aria-label={attention ? 'Attention' : 'Astuce'} />
          <p className="leading-relaxed"><RichText>{bloc.texte}</RichText></p>
        </div>
      );
    }
    case 'cartes':
      return <Cartes items={bloc.items} portrait={bloc.portrait} />;
    case 'crafts':
      return <div className="my-6 grid gap-4 lg:grid-cols-2">{bloc.items.map((c) => <GrilleCraft key={c.nom} craft={c} />)}</div>;
  }
}

export default function Blocs({ blocs }: { blocs: Bloc[] }) {
  return blocs.map((bloc, i) => <UnBloc key={i} bloc={bloc} />);
}
