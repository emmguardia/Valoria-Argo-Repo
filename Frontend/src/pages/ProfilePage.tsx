import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { User, Mail, Coins, Trash2, AlertTriangle, Link2, MailCheck } from 'lucide-react';
import SEO from '../components/SEO';
import ShopAccount from '../components/ShopAccount';
import { useUser } from '../context/UserContext';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { isLoggedIn, ecus, profile, token, updateProfile, deleteAccount } = useUser();
  const [resend, setResend] = useState<{ busy: boolean; text: string | null }>({ busy: false, text: null });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteState, setDeleteState] = useState<{ busy: boolean; error: string | null }>({ busy: false, error: null });
  const [editPseudo, setEditPseudo] = useState(profile?.pseudo ?? '');
  const [editEmail, setEditEmail] = useState(profile?.email ?? '');
  const [isEditing, setIsEditing] = useState(false);
  // Arrivée juste après l'inscription : on propose tout de suite de lier le compte Minecraft
  const [searchParams] = useSearchParams();
  const bienvenue = searchParams.get('bienvenue') === '1';

  if (!isLoggedIn) {
    navigate('/connexion', { replace: true });
    return null;
  }

  // Adresse e-mail pas encore confirmée : renvoyer le lien (au plus une fois par minute)
  const resendMail = async () => {
    if (!token) return;
    setResend({ busy: true, text: null });
    const res = await fetch('/api/auth/resend-verification', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
    const payload = await res.json().catch(() => ({}));
    setResend({
      busy: false,
      text: res.ok ? `E-mail envoyé à ${payload.email ?? profile?.email}. Pense à regarder dans les spams.` : payload?.error || `Erreur ${res.status}`,
    });
  };

  const handleSaveProfile = () => {
    // Compte lié : le pseudo est celui du jeu, il n'est pas envoyé
    updateProfile({ pseudo: profile?.linked ? undefined : editPseudo.trim(), email: editEmail.trim() });
    setIsEditing(false);
  };

  // La session ne se ferme que si le serveur a bien supprimé le compte
  const handleDeleteAccount = async () => {
    setDeleteState({ busy: true, error: null });
    try {
      await deleteAccount(deletePassword);
      navigate('/');
    } catch (err) {
      setDeleteState({ busy: false, error: err instanceof Error ? err.message : 'Suppression impossible' });
    }
  };


  return (
    <div className="min-h-screen bg-[#fefce8]">
      <SEO noindex title="Mon profil" description="Gère tes informations personnelles et consulte ton historique d'achats." url="/profile" />
      <section className="relative py-20 bg-gradient-to-b from-[#1e3a5f] to-[#152a45] border-b border-[#f59e0b]/20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="uppercase tracking-[0.35em] text-xs text-[#fbbf24]/90 font-medium">Compte</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mt-2">Mon profil</h1>
          <p className="text-white/85 max-w-2xl mt-4 text-lg">
            Gère tes informations personnelles et consulte ton historique d'achats.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {profile?.emailVerified === false && (
            <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-6 text-red-900" role="status">
              <p className="flex items-center gap-2 text-lg font-bold">
                <span className="h-3 w-3 shrink-0 rounded-full bg-red-500" aria-hidden="true" />
                Confirme ton adresse e-mail
              </p>
              <p className="mt-2 text-sm">
                On t'a envoyé un lien à <strong>{profile.email}</strong> (expéditeur valoria@zenixweb.fr). Il faut le confirmer pour acheter des Écus.
              </p>
              <button
                type="button"
                onClick={resendMail}
                disabled={resend.busy}
                className="mt-3 inline-flex items-center gap-2 font-semibold text-red-900 underline disabled:opacity-60"
              >
                <MailCheck className="h-4 w-4" aria-hidden="true" /> {resend.busy ? 'Envoi…' : 'Renvoyer l\'e-mail'}
              </button>
              {resend.text && <p className="mt-2 text-sm">{resend.text}</p>}
            </div>
          )}
          {profile?.linked === false && (
            <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-6 text-red-900" role="status">
              <p className="flex items-center gap-2 text-lg font-bold">
                <span className="h-3 w-3 shrink-0 rounded-full bg-red-500" aria-hidden="true" />
                {bienvenue ? 'Compte créé ! Dernière étape : lie ton compte Minecraft' : 'Il te reste une étape : lier ton compte Minecraft'}
              </p>
              <p className="mt-2 text-sm">
                Sans ça, tes achats et tes Écus ne peuvent pas arriver en jeu. Ça prend 10 secondes : un code à taper sur le serveur.
              </p>
              <a href="#compte-minecraft" className="mt-3 inline-flex items-center gap-2 font-semibold text-red-900 underline">
                <Link2 className="h-4 w-4" aria-hidden="true" /> Lier mon compte maintenant
              </a>
            </div>
          )}
          {/* Liaison au jeu en premier tant qu'elle n'est pas faite */}
          {profile?.linked === false && <ShopAccount autoCode={bienvenue} />}

          {/* Infos personnelles */}
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-900/5 border border-gray-100 p-8">
            <h2 className="font-display text-xl text-gray-900 mb-6 flex items-center gap-2">
              <User className="w-6 h-6 text-[#1e3a5f]" />
              Informations personnelles
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Conformément au RGPD, tu peux modifier ou supprimer tes données à tout moment.
            </p>
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label htmlFor="profile-pseudo" className="block text-sm font-medium text-gray-700 mb-2">
                    Pseudo Minecraft
                  </label>
                  <input
                    id="profile-pseudo"
                    type="text"
                    value={editPseudo}
                    onChange={(e) => setEditPseudo(e.target.value)}
                    placeholder="TonPseudo"
                    maxLength={16}
                    disabled={profile?.linked}
                    aria-describedby={profile?.linked ? 'profile-pseudo-lie' : undefined}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent outline-none disabled:bg-gray-100 disabled:text-gray-500"
                  />
                  {profile?.linked && (
                    <p id="profile-pseudo-lie" className="mt-1.5 text-sm text-gray-500">
                      Compte lié au jeu : ton pseudo est celui de Minecraft et se met à jour tout seul.
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="profile-email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    placeholder="ton@email.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent outline-none"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="px-6 py-3 rounded-xl bg-[#1e3a5f] text-white font-semibold hover:bg-[#152a45] transition-colors"
                  >
                    Enregistrer
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setEditPseudo(profile?.pseudo ?? '');
                      setEditEmail(profile?.email ?? '');
                    }}
                    className="px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <User className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Pseudo Minecraft</p>
                    <p className="font-medium text-gray-900">{profile?.pseudo || '—'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">{profile?.email || '—'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl">
                  <Coins className="w-5 h-5 text-amber-600" />
                  <div>
                    <p className="text-sm text-gray-500">Solde actuel</p>
                    <p className="font-bold text-[#1e3a5f]">{ecus} Écus</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditPseudo(profile?.pseudo ?? '');
                    setEditEmail(profile?.email ?? '');
                    setIsEditing(true);
                  }}
                  className="px-6 py-3 rounded-xl border-2 border-[#1e3a5f] text-[#1e3a5f] font-semibold hover:bg-[#1e3a5f]/5 transition-colors"
                >
                  Modifier mes informations
                </button>
              </div>
            )}
          </div>

          {/* Liaison au jeu, achats et leur livraison, mouvements d'Écus (données du serveur) */}
          {profile?.linked !== false && <ShopAccount />}

          {/* Suppression du compte */}
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-900/5 border border-red-100 p-8">
            <h2 className="font-display text-xl text-gray-900 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              Zone de danger
            </h2>
            <p className="text-gray-600 mb-6">
              La suppression de ton compte effacera toutes tes données (profil, historique, Écus). Cette action est irréversible.
            </p>
            {showDeleteConfirm ? (
              <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                <p className="font-medium text-red-800 mb-4">Es-tu sûr de vouloir supprimer ton compte ?</p>
                <label htmlFor="delete-password" className="block text-sm font-medium text-red-800 mb-2">
                  Ton mot de passe, pour confirmer
                </label>
                <input
                  id="delete-password"
                  type="password"
                  autoComplete="current-password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  className="mb-4 w-full px-4 py-3 border border-red-200 rounded-lg bg-white focus:ring-2 focus:ring-red-400 focus:border-transparent outline-none"
                />
                {deleteState.error && <p role="alert" className="mb-4 text-sm font-semibold text-red-700">{deleteState.error}</p>}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleDeleteAccount}
                    disabled={!deletePassword || deleteState.busy}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors disabled:opacity-60"
                  >
                    <Trash2 className="w-5 h-5" />
                    Oui, supprimer
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-red-200 text-red-600 font-semibold hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
                Supprimer mon compte
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
