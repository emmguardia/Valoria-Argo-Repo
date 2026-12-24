import { Link } from 'react-router-dom';

const MARQUES = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

/** **gras**, `commande` et [lien](/adresse) des textes du wiki. */
export default function RichText({ children }: { children: string }) {
  return children.split(MARQUES).map((bout, i) => {
    if (bout.startsWith('**')) return <strong key={i} className="font-extrabold text-white">{bout.slice(2, -2)}</strong>;
    if (bout.startsWith('`')) {
      return (
        <code key={i} className="rounded-md bg-nuit-950 px-1.5 py-0.5 font-mono text-[0.88em] font-bold text-ciel [overflow-wrap:anywhere]">
          {bout.slice(1, -1)}
        </code>
      );
    }
    const lien = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(bout);
    if (!lien) return bout;
    const style = 'font-bold text-or underline decoration-or/40 underline-offset-4 hover:decoration-or';
    return lien[2].startsWith('/') ? (
      <Link key={i} to={lien[2]} className={style}>{lien[1]}</Link>
    ) : (
      <a key={i} href={lien[2]} className={style} target="_blank" rel="noreferrer">{lien[1]}</a>
    );
  });
}
