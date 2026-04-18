import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../utils/api";

// ─── Composant champ ─────────────────────────────────────────────────────────
function Champ({ label, icon, error, hint, children }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
          {label}
        </label>
        {hint && <span className="text-[10px] text-slate-400 italic">{hint}</span>}
      </div>
      <div
        className={`group relative flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-white transition-all duration-200
          ${error
            ? "border-red-300 ring-2 ring-red-100"
            : "border-slate-200 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/10"
          }`}
      >
        <i className={`${icon} text-sm text-slate-300 group-focus-within:text-brand-blue transition-colors`} />
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 4 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="flex items-center gap-1.5 text-[11px] text-red-500 font-medium"
          >
            <i className="fa-solid fa-triangle-exclamation text-[10px]" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Force mot de passe ───────────────────────────────────────────────────────
function ForceMotDePasse({ valeur }) {
  const regles = [
    { texte: "8 caractères",  ok: valeur.length >= 8          },
    { texte: "Majuscule",     ok: /[A-Z]/.test(valeur)        },
    { texte: "Chiffre",       ok: /\d/.test(valeur)           },
    { texte: "Minuscule",     ok: /[a-z]/.test(valeur)        },
  ];
  const score = regles.filter((r) => r.ok).length;
  const paliers = [
    { label: "Faible",    couleur: "bg-red-400"    },
    { label: "Passable",  couleur: "bg-orange-400" },
    { label: "Bon",       couleur: "bg-yellow-400" },
    { label: "Fort",      couleur: "bg-emerald-400"},
    { label: "Excellent", couleur: "bg-emerald-600"},
  ];
  const palier = paliers[score] ?? paliers[0];

  if (!valeur) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-2 space-y-2"
    >
      <div className="flex gap-1 items-center">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-400 ${
              i < score ? palier.couleur : "bg-slate-100"
            }`}
          />
        ))}
        <span className={`text-[10px] font-bold ml-2 ${
          score < 2 ? "text-red-400" : score < 3 ? "text-orange-400" : "text-emerald-600"
        }`}>
          {palier.label}
        </span>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {regles.map((r) => (
          <span key={r.texte} className={`flex items-center gap-1 text-[10px] transition-colors ${
            r.ok ? "text-emerald-600 font-semibold" : "text-slate-400"
          }`}>
            <i className={`fa-solid ${r.ok ? "fa-circle-check" : "fa-circle"} text-[9px]`} />
            {r.texte}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Sélecteur de rôle ────────────────────────────────────────────────────────
const ROLES = [
  {
    valeur: "etudiant",
    emoji:  "🧑🏾‍🎓",
    titre:  "Étudiant",
    sousTitre: "Je veux apprendre",
    couleur: "from-blue-500 to-brand-blue",
    bg: "bg-blue-50",
    ring: "ring-brand-blue",
  },
  {
    valeur: "formateur",
    emoji:  "👨🏿‍🏫",
    titre:  "Formateur",
    sousTitre: "Je veux enseigner",
    couleur: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    ring: "ring-violet-500",
  },
  {
    valeur: "admin_univ",
    emoji:  "🏛️",
    titre:  "Admin Université",
    sousTitre: "Je gère mon université",
    couleur: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    ring: "ring-emerald-500",
  },
];

// ─── Panneau gauche (illustration) ───────────────────────────────────────────
function PanneauGauche({ etape, role }) {
  const info = {
    etudiant: {
      titre: "Rejoignez l'élite académique",
      points: [
        "Accès à 340+ formations certifiantes",
        "Cours dispensés par les profs de l'UCAD, UGB…",
        "Certificats reconnus par votre université",
        "Progressez à votre rythme, 100% en ligne",
      ],
    },
    formateur: {
      titre: "Partagez votre expertise",
      points: [
        "Touchez des milliers d'étudiants",
        "Créez vos modules et quiz facilement",
        "Tableau de bord analytics en temps réel",
        "Revenus sur chaque inscription",
      ],
    },
  };
  const contenu = info[role] ?? info.etudiant;

  return (
    <div className="hidden lg:flex flex-col justify-between h-full p-10 relative overflow-hidden">
      {/* Fond dégradé */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-night via-blue-950 to-indigo-950" />
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-blue/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Logo */}
        <Link to="/" className="inline-flex items-center gap-2.5 mb-14">
          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
            <i className="fa-solid fa-graduation-cap text-white text-sm" />
          </div>
          <span className="text-lg font-extrabold text-white">
            Sene<span className="text-brand-sky">Learn</span>
          </span>
        </Link>

        {/* Étape indicator */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2].map((n) => (
            <div key={n} className={`h-1 rounded-full transition-all duration-500 ${
              n <= etape ? "w-8 bg-brand-blue" : "w-4 bg-white/20"
            }`} />
          ))}
          <span className="text-white/40 text-xs ml-1">Étape {etape} / 2</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            <h2 className="text-2xl font-extrabold text-white leading-tight mb-6">
              {contenu.titre}
            </h2>
            <ul className="space-y-4">
              {contenu.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-3 text-sm text-white/70"
                >
                  <div className="w-5 h-5 rounded-full bg-brand-blue/30 border border-brand-blue/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="fa-solid fa-check text-[9px] text-brand-sky" />
                  </div>
                  {p}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Témoignage bas */}
      <div className="relative z-10 mt-10 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
        <div className="flex gap-0.5 mb-3">
          {[1,2,3,4,5].map((s) => <i key={s} className="fa-solid fa-star text-yellow-400 text-xs" />)}
        </div>
        <p className="text-white/80 text-sm leading-relaxed italic mb-3">
          "En 3 mois sur SeneLearn, j'ai validé ma certification IA et décroché un stage à Dakar Tech Hub."
        </p>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-sm">
            🧑🏾‍💻
          </div>
          <div>
            <div className="text-white text-xs font-bold">Moussa Diallo</div>
            <div className="text-white/40 text-[10px]">UCAD · L3 Informatique</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE PRINCIPALE ──────────────────────────────────────────────────────────
export default function RegisterPage() {
  const navigate = useNavigate();

  const [etape, setEtape]   = useState(1);
  const [charge, setCharge] = useState(false);
  const [erreurs, setErreurs] = useState({});
  const [afficherMdp, setAfficherMdp] = useState(false);
  const [univs, setUnivs]   = useState([]);

  const [form, setForm] = useState({
    nom: "", prenom: "", email: "",
    mot_de_passe: "", confirmer: "",
    role: "etudiant", Univ_ID: "",
  });

  const champRef = useRef(null);

  useEffect(() => {
    api.get("/api/universites")
      .then(({ data }) => setUnivs(data.data ?? []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    champRef.current?.focus();
  }, [etape]);

  const set = (cle) => (e) => {
    const val = e.target.value;
    setForm((f) => ({ ...f, [cle]: val }));
    setErreurs((er) => ({ ...er, [cle]: "" }));
  };

  // ── Validation étape 1 ────────────────────────────────────────
  const validerEtape1 = () => {
    const e = {};
    if (!form.role)    e.role    = "Choisissez un profil.";
    if (!form.Univ_ID) e.Univ_ID = "Sélectionnez votre université.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  };

  // ── Validation étape 2 ────────────────────────────────────────
  const validerEtape2 = () => {
    const e = {};
    if (!form.nom.trim())    e.nom    = "Requis.";
    if (!form.prenom.trim()) e.prenom = "Requis.";
    if (!form.email)                            e.email = "Requis.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Email invalide.";
    if (!form.mot_de_passe)                     e.mot_de_passe = "Requis.";
    else if (form.mot_de_passe.length < 8)      e.mot_de_passe = "Minimum 8 caractères.";
    else if (!/[A-Z]/.test(form.mot_de_passe))  e.mot_de_passe = "Au moins une majuscule.";
    else if (!/\d/.test(form.mot_de_passe))     e.mot_de_passe = "Au moins un chiffre.";
    if (form.mot_de_passe !== form.confirmer)   e.confirmer = "Les mots de passe ne correspondent pas.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  };

  const suivant = () => { if (validerEtape1()) setEtape(2); };

  // ── Soumission ────────────────────────────────────────────────
  const soumettre = async (ev) => {
    ev.preventDefault();
    if (!validerEtape2()) return;

    setCharge(true);
    const toastId = toast.loading("Création de votre compte…");

    try {
      const { nom, prenom, email, mot_de_passe, role, Univ_ID } = form;
      const { data } = await api.post("/api/inscription", {
        nom, prenom, email, mot_de_passe, role,
        Univ_ID: Univ_ID || null,
      });

      if (data.success) {
        toast.success("Compte créé ! Connectez-vous.", { id: toastId, duration: 4000 });
        navigate("/connexion");
      } else {
        // Erreur champ par champ retournée par le serveur
        if (data.erreurs) setErreurs(data.erreurs);
        toast.error(data.message ?? "Une erreur est survenue.", { id: toastId });
      }
    } catch (err) {
      const msg = err.response?.data?.message ?? "Impossible de contacter le serveur.";
      toast.error(msg, { id: toastId });
    } finally {
      setCharge(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* ── Panneau gauche ── */}
      <div className="w-[420px] flex-shrink-0">
        <PanneauGauche etape={etape} role={form.role} />
      </div>

      {/* ── Panneau droit (formulaire) ── */}
      <div className="flex-1 flex flex-col justify-center px-8 py-12 overflow-y-auto">
        <div className="max-w-md mx-auto w-full">

          {/* Logo mobile */}
          <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center">
              <i className="fa-solid fa-graduation-cap text-white text-xs" />
            </div>
            <span className="font-extrabold text-brand-night">
              Sene<span className="text-brand-blue">Learn</span>
            </span>
          </Link>

          {/* En-tête */}
          <div className="mb-8">
            <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2">
              Inscription gratuite
            </p>
            <h1 className="text-3xl font-extrabold text-brand-night leading-tight">
              {etape === 1 ? "Quel est votre profil ?" : "Vos informations"}
            </h1>
            <p className="text-slate-400 text-sm mt-2">
              {etape === 1
                ? "On personnalise votre expérience selon votre rôle."
                : "Ces infos restent confidentielles et sécurisées."}
            </p>
          </div>

          {/* ── Étape 1 ── */}
          <AnimatePresence mode="wait">
            {etape === 1 && (
              <motion.div
                key="etape1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Sélecteur rôle */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">
                    Je suis…
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {ROLES.map((r) => (
                      <button
                        key={r.valeur}
                        type="button"
                        onClick={() => {
                          setForm((f) => ({ ...f, role: r.valeur }));
                          setErreurs((e) => ({ ...e, role: "" }));
                        }}
                        className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-200 overflow-hidden ${
                          form.role === r.valeur
                            ? `border-brand-blue ${r.bg} shadow-md`
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        {form.role === r.valeur && (
                          <motion.div
                            layoutId="role-check"
                            className="absolute top-3 right-3 w-5 h-5 rounded-full bg-brand-blue flex items-center justify-center"
                          >
                            <i className="fa-solid fa-check text-white text-[9px]" />
                          </motion.div>
                        )}
                        <div className="text-3xl mb-3">{r.emoji}</div>
                        <div className="font-bold text-sm text-brand-night">{r.titre}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{r.sousTitre}</div>
                      </button>
                    ))}
                  </div>
                  {erreurs.role && (
                    <p className="text-[11px] text-red-500 mt-2 flex items-center gap-1">
                      <i className="fa-solid fa-triangle-exclamation text-[10px]" /> {erreurs.role}
                    </p>
                  )}
                </div>

                {/* Université */}
                <Champ label="Université" icon="fa-solid fa-university" error={erreurs.Univ_ID}>
                  <select
                    ref={champRef}
                    value={form.Univ_ID}
                    onChange={set("Univ_ID")}
                    className="flex-1 text-sm text-brand-night bg-transparent outline-none appearance-none"
                  >
                    <option value="">Sélectionnez votre université…</option>
                    {univs.length > 0 ? univs.map((u) => (
                      <option key={u.Univ_ID} value={u.Univ_ID}>{u.Nom_Univ}</option>
                    )) : (
                      <>
                        <option value="1">UCAD — Université Cheikh Anta Diop</option>
                        <option value="2">UGB — Université Gaston Berger</option>
                        <option value="3">UZK — Université de Ziguinchor</option>
                        <option value="4">UT — Université de Thiès</option>
                      </>
                    )}
                  </select>
                  <i className="fa-solid fa-chevron-down text-slate-300 text-xs pointer-events-none" />
                </Champ>

                <button
                  type="button"
                  onClick={suivant}
                  className="w-full py-4 rounded-2xl bg-brand-night text-white font-bold text-sm hover:bg-blue-950 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2"
                >
                  Continuer
                  <i className="fa-solid fa-arrow-right" />
                </button>

                <p className="text-center text-sm text-slate-400">
                  Déjà inscrit ?{" "}
                  <Link to="/connexion" className="font-bold text-brand-blue hover:underline">
                    Se connecter
                  </Link>
                </p>
              </motion.div>
            )}

            {/* ── Étape 2 ── */}
            {etape === 2 && (
              <motion.form
                key="etape2"
                onSubmit={soumettre}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
                noValidate
              >
                {/* Nom / Prénom */}
                <div className="grid grid-cols-2 gap-3">
                  <Champ label="Nom" icon="fa-solid fa-user" error={erreurs.nom}>
                    <input
                      ref={champRef}
                      type="text"
                      value={form.nom}
                      onChange={set("nom")}
                      placeholder="Diallo"
                      className="flex-1 text-sm text-brand-night bg-transparent outline-none placeholder-slate-300"
                    />
                  </Champ>
                  <Champ label="Prénom" icon="fa-solid fa-user" error={erreurs.prenom}>
                    <input
                      type="text"
                      value={form.prenom}
                      onChange={set("prenom")}
                      placeholder="Aminata"
                      className="flex-1 text-sm text-brand-night bg-transparent outline-none placeholder-slate-300"
                    />
                  </Champ>
                </div>

                {/* Email */}
                <Champ label="Adresse email" icon="fa-solid fa-envelope" error={erreurs.email}
                  hint="Utilisez votre email universitaire si possible">
                  <input
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="aminata@ucad.edu.sn"
                    className="flex-1 text-sm text-brand-night bg-transparent outline-none placeholder-slate-300"
                  />
                </Champ>

                {/* Mot de passe */}
                <div>
                  <Champ label="Mot de passe" icon="fa-solid fa-lock" error={erreurs.mot_de_passe}>
                    <input
                      type={afficherMdp ? "text" : "password"}
                      value={form.mot_de_passe}
                      onChange={set("mot_de_passe")}
                      placeholder="Min. 8 car. avec majuscule et chiffre"
                      className="flex-1 text-sm text-brand-night bg-transparent outline-none placeholder-slate-300"
                    />
                    <button
                      type="button"
                      onClick={() => setAfficherMdp((v) => !v)}
                      className="text-slate-300 hover:text-brand-blue transition-colors"
                    >
                      <i className={`fa-solid ${afficherMdp ? "fa-eye-slash" : "fa-eye"} text-sm`} />
                    </button>
                  </Champ>
                  <ForceMotDePasse valeur={form.mot_de_passe} />
                </div>

                {/* Confirmer */}
                <Champ label="Confirmer le mot de passe" icon="fa-solid fa-shield-halved"
                  error={erreurs.confirmer}>
                  <input
                    type="password"
                    value={form.confirmer}
                    onChange={set("confirmer")}
                    placeholder="Même mot de passe"
                    className="flex-1 text-sm text-brand-night bg-transparent outline-none placeholder-slate-300"
                  />
                  {form.confirmer && form.confirmer === form.mot_de_passe && (
                    <i className="fa-solid fa-circle-check text-emerald-500 text-sm" />
                  )}
                </Champ>

                {/* Résumé sélection étape 1 */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-brand-sky/30 border border-brand-blue/15">
                  <span className="text-xl">
                    {ROLES.find((r) => r.valeur === form.role)?.emoji}
                  </span>
                  <div className="text-xs">
                    <span className="font-bold text-brand-night capitalize">{form.role}</span>
                    <span className="text-slate-400 mx-1">·</span>
                    <span className="text-slate-500">
                      {univs.find((u) => String(u.Univ_ID) === String(form.Univ_ID))?.Nom_Univ
                        ?? "Université sélectionnée"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEtape(1)}
                    className="ml-auto text-brand-blue text-[11px] font-semibold hover:underline"
                  >
                    Modifier
                  </button>
                </div>

                {/* Boutons */}
                <div className="pt-2 space-y-3">
                  <motion.button
                    type="submit"
                    disabled={charge}
                    whileHover={!charge ? { scale: 1.015 } : {}}
                    whileTap={!charge ? { scale: 0.985 } : {}}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-blue to-blue-700 text-white font-bold text-sm shadow-lg disabled:opacity-60 flex items-center justify-center gap-2.5 transition-all"
                  >
                    {charge ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin" />
                        Création en cours…
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-user-plus" />
                        Créer mon compte gratuitement
                      </>
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => setEtape(1)}
                    className="w-full py-3 text-sm text-slate-400 hover:text-brand-blue flex items-center justify-center gap-2 transition-colors"
                  >
                    <i className="fa-solid fa-arrow-left text-xs" />
                    Retour à l'étape précédente
                  </button>
                </div>

                <p className="text-center text-[11px] text-slate-400 leading-relaxed">
                  En créant un compte, vous acceptez nos{" "}
                  <a href="#" className="text-brand-blue hover:underline">Conditions d'utilisation</a>
                  {" "}et notre{" "}
                  <a href="#" className="text-brand-blue hover:underline">Politique de confidentialité</a>.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
