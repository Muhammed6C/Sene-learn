import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../utils/api";

// ─── Config catégories ────────────────────────────────────────────────────────
const CAT_CONFIG = {
  "Intelligence Artificielle": { icon: "fa-robot",           gradient: "from-violet-500 to-purple-600" },
  "Développement Web":         { icon: "fa-code",            gradient: "from-[#2563EB] to-blue-700"    },
  "Management":                { icon: "fa-briefcase",       gradient: "from-amber-500 to-orange-500"  },
  "Santé Publique":            { icon: "fa-heart-pulse",     gradient: "from-red-500 to-pink-600"      },
  "Finance":                   { icon: "fa-chart-line",      gradient: "from-emerald-500 to-teal-600"  },
  "Droit":                     { icon: "fa-scale-balanced",  gradient: "from-slate-500 to-slate-700"   },
  "Sciences":                  { icon: "fa-flask",           gradient: "from-cyan-500 to-blue-600"     },
  "Langues":                   { icon: "fa-language",        gradient: "from-rose-500 to-red-500"      },
  "Autre":                     { icon: "fa-star",            gradient: "from-gray-400 to-gray-600"     },
};
const defCat = { icon: "fa-book", gradient: "from-[#2563EB] to-blue-700" };

// ─── Navbar catalogue ─────────────────────────────────────────────────────────
function NavCatalogue() {
  const user = (() => {
    try { return JSON.parse(localStorage.getItem("senelearn_user")); } catch { return null; }
  })();

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563EB] to-blue-700 flex items-center justify-center">
              <i className="fa-solid fa-graduation-cap text-white text-xs" />
            </div>
            <span className="font-extrabold text-[#021024]">
              Sene<span className="text-[#2563EB]">Learn</span>
            </span>
          </Link>
          <Link
            to="/dashboard"
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-[#2563EB] transition-colors"
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            Tableau de bord
          </Link>
        </div>

        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 hidden sm:block">
              {user.prenom} {user.nom}
            </span>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-blue-700 flex items-center justify-center text-white font-bold text-sm">
              {user.prenom?.[0]}{user.nom?.[0]}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ─── Carte formation ──────────────────────────────────────────────────────────
function CarteFormation({ formation, onInscrire, inscriptions }) {
  const cfg     = CAT_CONFIG[formation.categorie] ?? defCat;
  const dejaInscrit = inscriptions.includes(formation.Formation_ID);
  const [loading, setLoading] = useState(false);

  const handleInscrire = async () => {
    if (dejaInscrit || loading) return;
    setLoading(true);
    await onInscrire(formation.Formation_ID);
    setLoading(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
    >
      {/* Image / cover */}
      <div className={`h-40 bg-gradient-to-br ${cfg.gradient} relative flex items-center justify-center flex-shrink-0`}>
        {formation.image_couverture ? (
          <img
            src={formation.image_couverture}
            alt={formation.Libelle}
            className="w-full h-full object-cover absolute inset-0"
          />
        ) : (
          <i className={`fa-solid ${cfg.icon} text-white/30 text-5xl`} />
        )}
        {/* Badge catégorie */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold border border-white/30">
          {formation.categorie}
        </span>
        {/* Prix */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white text-[#2563EB] text-[10px] font-extrabold shadow">
          {parseFloat(formation.prix) === 0 ? "Gratuit" : `${parseFloat(formation.prix).toLocaleString()} FCFA`}
        </span>
      </div>

      {/* Contenu */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-extrabold text-[#021024] text-sm leading-snug mb-2 line-clamp-2">
          {formation.Libelle}
        </h3>

        <div className="flex items-center gap-2 mb-1">
          <i className="fa-solid fa-university text-slate-300 text-xs" />
          <span className="text-xs text-slate-500 truncate">{formation.Nom_Univ}</span>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <i className="fa-solid fa-chalkboard-user text-slate-300 text-xs" />
          <span className="text-xs text-slate-500 truncate">{formation.formateur_nom}</span>
        </div>

        {formation.Duree_Formation && (
          <div className="flex items-center gap-1.5 mb-4">
            <i className="fa-solid fa-clock text-slate-300 text-xs" />
            <span className="text-xs text-slate-400">{formation.Duree_Formation}</span>
          </div>
        )}

        {/* Bouton */}
        <div className="mt-auto">
          {dejaInscrit ? (
            <Link
              to="/dashboard"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-50 text-emerald-600 text-sm font-bold border border-emerald-200 hover:bg-emerald-100 transition-colors"
            >
              <i className="fa-solid fa-circle-check" />
              Déjà inscrit — Voir le cours
            </Link>
          ) : (
            <button
              onClick={handleInscrire}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-bold hover:bg-blue-700 disabled:opacity-60 transition-all active:scale-[0.98]"
            >
              {loading ? (
                <><i className="fa-solid fa-spinner fa-spin" /> Inscription…</>
              ) : (
                <><i className="fa-solid fa-plus" /> S'inscrire</>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Squelette de chargement ──────────────────────────────────────────────────
function Squelette() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden animate-pulse">
      <div className="h-40 bg-slate-100" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-slate-100 rounded-full w-3/4" />
        <div className="h-3 bg-slate-100 rounded-full w-1/2" />
        <div className="h-3 bg-slate-100 rounded-full w-2/3" />
        <div className="h-9 bg-slate-100 rounded-xl mt-4" />
      </div>
    </div>
  );
}

// ─── PAGE PRINCIPALE ──────────────────────────────────────────────────────────
export default function CatalogueFormations() {
  const navigate = useNavigate();

  const [formations,   setFormations]   = useState([]);
  const [filtrees,     setFiltrees]     = useState([]);
  const [inscriptions, setInscriptions] = useState([]); // Formation_IDs déjà inscrits
  const [categories,   setCategories]   = useState([]);
  const [catActive,    setCatActive]    = useState("Toutes");
  const [recherche,    setRecherche]    = useState("");
  const [chargement,   setChargement]   = useState(true);

  // ── Chargement initial ────────────────────────────────────────
  useEffect(() => {
    Promise.allSettled([
      api.get("/api/formations"),
      api.get("/api/etudiant/dashboard"),
    ])
      .then(([resF, resD]) => {
        if (resF.status === "rejected") {
          toast.error("Impossible de charger les formations.");
          return;
        }

        const f = resF.value.data.data ?? [];
        setFormations(f);
        setFiltrees(f);

        const cats = [...new Set(f.map((x) => x.categorie).filter(Boolean))];
        setCategories(cats);

        // Formations déjà inscrites (si dashboard OK)
        if (resD.status === "fulfilled") {
          const ids = (resD.value.data.inscriptions ?? []).map((i) => Number(i.Formation_ID));
          setInscriptions(ids);
        }
      })
      .finally(() => setChargement(false));
  }, []);

  // ── Filtrage ──────────────────────────────────────────────────
  useEffect(() => {
    let result = formations;
    if (catActive !== "Toutes") {
      result = result.filter((f) => f.categorie === catActive);
    }
    if (recherche.trim()) {
      const q = recherche.toLowerCase();
      result = result.filter(
        (f) =>
          f.Libelle?.toLowerCase().includes(q) ||
          f.Nom_Univ?.toLowerCase().includes(q) ||
          f.formateur_nom?.toLowerCase().includes(q)
      );
    }
    setFiltrees(result);
  }, [catActive, recherche, formations]);

  // ── Inscription ───────────────────────────────────────────────
  const inscrire = useCallback(async (formationId) => {
    const tid = toast.loading("Inscription en cours…");
    try {
      const { data } = await api.post("/api/etudiant/inscrire", { formation_id: formationId });
      if (data.success) {
        setInscriptions((prev) => [...prev, formationId]);
        toast.success("Inscription réussie ! Bonne formation. 🎉", { id: tid, duration: 5000 });
      } else if (data.code === "DEJA_INSCRIT") {
        toast.error("Vous êtes déjà inscrit.", { id: tid });
      } else {
        toast.error(data.message ?? "Erreur lors de l'inscription.", { id: tid });
      }
    } catch (err) {
      const msg = err.response?.data?.message ?? "Erreur serveur.";
      toast.error(msg, { id: tid });
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <NavCatalogue />

      {/* ── Hero ── */}
      <div className="bg-gradient-to-br from-[#021024] via-blue-950 to-indigo-950 py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C1E8FF] text-xs font-bold uppercase tracking-widest mb-3"
          >
            Catalogue de formations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.07 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight"
          >
            Trouvez la formation qui<br />
            <span className="text-[#C1E8FF]">transforme votre carrière</span>
          </motion.h1>

          {/* Barre de recherche */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="relative max-w-xl mx-auto"
          >
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher une formation, université, formateur…"
              className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white text-sm text-[#021024] placeholder-slate-400 outline-none shadow-xl focus:ring-2 focus:ring-[#2563EB]/30"
            />
            {recherche && (
              <button
                onClick={() => setRecherche("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* ── Filtres catégories ── */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {["Toutes", ...categories].map((cat) => {
            const cfg = CAT_CONFIG[cat];
            return (
              <button
                key={cat}
                onClick={() => setCatActive(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  catActive === cat
                    ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                }`}
              >
                {cfg && <i className={`fa-solid ${cfg.icon} text-xs`} />}
                {cat}
              </button>
            );
          })}

          <span className="ml-auto text-sm text-slate-400">
            {filtrees.length} formation{filtrees.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* ── Grille ── */}
        {chargement ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <Squelette key={i} />)}
          </div>
        ) : filtrees.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-5">
              <i className="fa-solid fa-magnifying-glass text-slate-300 text-3xl" />
            </div>
            <p className="font-bold text-[#021024] text-lg">Aucune formation trouvée</p>
            <p className="text-slate-400 text-sm mt-2 mb-5">
              {recherche ? `Aucun résultat pour "${recherche}"` : "Cette catégorie est encore vide."}
            </p>
            <button
              onClick={() => { setRecherche(""); setCatActive("Toutes"); }}
              className="px-5 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Voir toutes les formations
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence>
              {filtrees.map((f) => (
                <CarteFormation
                  key={f.Formation_ID}
                  formation={f}
                  onInscrire={inscrire}
                  inscriptions={inscriptions}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
