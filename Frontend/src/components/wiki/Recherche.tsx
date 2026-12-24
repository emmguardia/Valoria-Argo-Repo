import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../../data/wiki';
import { chercher, indexer } from '../../data/wiki/recherche';

export default function Recherche({ grand = false }: { grand?: boolean }) {
  const [requete, setRequete] = useState('');
  const [choix, setChoix] = useState(0);
  const champ = useRef<HTMLInputElement>(null);
  const naviguer = useNavigate();
  const index = useMemo(() => indexer(CATEGORIES), []);
  const resultats = useMemo(() => chercher(index, requete), [index, requete]);

  // Ctrl+K ou « / » : aller à la recherche
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      const ecrit = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !ecrit)) {
        e.preventDefault();
        champ.current?.focus();
      }
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);

  const clavier = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setRequete('');
    if (resultats.length === 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setChoix((c) => (c + 1) % resultats.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setChoix((c) => (c + resultats.length - 1) % resultats.length); }
    if (e.key === 'Enter') { naviguer(`/wiki/${resultats[choix].article.slug}`); setRequete(''); }
  };

  return (
    <div className="relative" role="search">
      <Search className={`pointer-events-none absolute left-4 text-ciel ${grand ? 'top-4 h-6 w-6' : 'top-3 h-5 w-5'}`} aria-hidden />
      <input
        ref={champ}
        type="search"
        value={requete}
        onChange={(e) => { setRequete(e.target.value); setChoix(0); }}
        onKeyDown={clavier}
        placeholder={grand ? 'Rechercher : siège, dynamite, rangs…' : 'Rechercher…'}
        aria-label="Rechercher dans le wiki"
        className={`w-full rounded-2xl border-2 border-ciel/30 bg-nuit-950 pr-4 text-white placeholder:text-brume-600 focus:border-or ${grand ? 'h-14 pl-13 text-lg' : 'h-11 pl-11'}`}
      />
      {requete.trim() && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border-2 border-ciel/30 bg-nuit-850 p-2 text-left shadow-2xl">
          {resultats.length === 0 && <p className="p-3 text-brume-400">Rien pour « {requete.trim()} ». Essaie un autre mot, ou demande sur le Discord.</p>}
          {resultats.map((r, i) => (
            <Link key={r.article.slug} to={`/wiki/${r.article.slug}`} onClick={() => setRequete('')} onMouseEnter={() => setChoix(i)} className={`block rounded-xl p-3 ${i === choix ? 'bg-nuit-700' : ''}`}>
              <span className="font-display text-lg text-white">{r.article.titre}</span>
              <span className="ml-2 text-sm text-ciel">{r.section || r.categorie}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-brume-400">{r.extrait}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
