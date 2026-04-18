import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import toast from "react-hot-toast";
import api from "../utils/api";

// ════════════════════════════════════════════════════════════
//  CONSTANTES
// ════════════════════════════════════════════════════════════
const NAV = [
  { id: "dashboard",   label: "Tableau de bord", icon: "fa-gauge-high"   },
  { id: "cours",       label: "Mes Cours",        icon: "fa-book-open"   },
  { id: "certificats", label: "Certificats",      icon: "fa-certificate" },
  { id: "profil",      label: "Profil",           icon: "fa-circle-user" },
];

const GRADIENTS = [
  "from-[#2563EB] to-blue-700",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-red-500",
  "from-pink-500 to-rose-600",
  "from-amber-500 to-orange-500",
];

// ════════════════════════════════════════════════════════════
//  SIDEBAR
// ════════════════════════════════════════════════════════════
function Sidebar({ actif, onNav, utilisateur, onDeconnexion }) {
  return (
    <motion.aside
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-64 min-h-screen bg-white border-r border-slate-100 flex flex-col flex-shrink-0 shadow-sm"
    >
      <div className="px-6 py-5 border-b border-slate-100">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-blue-700 flex items-center justify-center">
            <i className="fa-solid fa-graduation-cap text-white text-sm" />
          </div>
          <span className="text-lg font-extrabold text-[#021024]">
            Sene<span className="text-[#2563EB]">Learn</span>
          </span>
        </Link>
      </div>

      <div className="mx-4 mt-5 p-4 rounded-2xl bg-[#C1E8FF]/30 border border-[#2563EB]/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-blue-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {utilisateur?.prenom?.[0]}{utilisateur?.nom?.[0]}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#021024] truncate">
              {utilisateur?.prenom} {utilisateur?.nom}
            </p>
            <p className="text-[11px] text-slate-400 truncate">{utilisateur?.email}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 mt-5 space-y-1">
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              actif === item.id
                ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25"
                : "text-slate-500 hover:bg-slate-50 hover:text-[#021024]"
            }`}
          >
            <i className={`fa-solid ${item.icon} w-4 text-sm`} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={onDeconnexion}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-50 hover:text-red-500 transition-all"
        >
          <i className="fa-solid fa-right-from-bracket w-4 text-sm" />
          Déconnexion
        </button>
      </div>
    </motion.aside>
  );
}

// ════════════════════════════════════════════════════════════
//  SQUELETTES
// ════════════════════════════════════════════════════════════
function SqStatCards() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {[1,2,3,4].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 animate-pulse">
          <div className="w-12 h-12 rounded-xl bg-slate-100 mb-4" />
          <div className="h-8 bg-slate-100 rounded-full w-1/2 mb-2" />
          <div className="h-3 bg-slate-100 rounded-full w-3/4" />
        </div>
      ))}
    </div>
  );
}

function SqCourseCards({ n = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-white animate-pulse">
          <div className="w-14 h-14 rounded-xl bg-slate-100 flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-100 rounded-full w-3/4" />
            <div className="h-3 bg-slate-100 rounded-full w-1/2" />
            <div className="h-2 bg-slate-100 rounded-full w-full" />
          </div>
          <div className="w-24 h-9 rounded-xl bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

function SqProfil() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="bg-white rounded-2xl p-8 border border-slate-100 flex items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-slate-100" />
        <div className="space-y-2">
          <div className="h-6 bg-slate-100 rounded-full w-40" />
          <div className="h-4 bg-slate-100 rounded-full w-24" />
        </div>
      </div>
      <div className="bg-white rounded-2xl p-8 border border-slate-100 space-y-4">
        {[1,2,3].map((i) => <div key={i} className="h-12 bg-slate-100 rounded-xl" />)}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  VUE TABLEAU DE BORD
// ════════════════════════════════════════════════════════════
function StatCard({ icon, gradient, label, valeur, suffix, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4`}>
        <i className={`fa-solid ${icon} text-white text-lg`} />
      </div>
      <div className="flex items-end gap-1">
        <span className="text-3xl font-extrabold text-[#021024]">
          <CountUp end={valeur} duration={2} decimals={Number.isInteger(valeur) ? 0 : 1} />
        </span>
        {suffix && <span className="text-slate-400 font-semibold mb-0.5">{suffix}</span>}
      </div>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </motion.div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-lg">
      <p className="text-xs font-bold text-[#021024]">{label}</p>
      <p className="text-xs text-[#2563EB]">{payload[0].value} session{payload[0].value !== 1 ? "s" : ""}</p>
    </div>
  );
}

function VueDashboard({ donnees, onNav }) {
  const { utilisateur, inscriptions, stats, activite } = donnees;
  const heure   = new Date().getHours();
  const salut   = heure < 12 ? "Bonjour" : heure < 18 ? "Bon après-midi" : "Bonsoir";
  const dateStr = new Date().toLocaleDateString("fr-FR", { weekday:"long", day:"numeric", month:"long" });
  const sessTotal = activite.reduce((s, j) => s + j.sessions, 0);
  const joursAct  = activite.filter((j) => j.sessions > 0).length;

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm text-slate-400 capitalize">{dateStr}</p>
          <h1 className="text-2xl font-extrabold text-[#021024] mt-0.5">
            {salut}, {utilisateur.prenom} 👋
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#2563EB] transition-colors shadow-sm">
            <i className="fa-solid fa-bell text-sm" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2563EB] rounded-full text-[9px] text-white flex items-center justify-center font-bold">3</span>
          </button>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-blue-700 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            {utilisateur.prenom?.[0]}{utilisateur.nom?.[0]}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard icon="fa-book"         gradient="from-[#2563EB] to-blue-700"      label="Cours suivis"           valeur={stats.cours_suivis}    suffix="cours" delay={0}    />
        <StatCard icon="fa-clock"        gradient="from-violet-500 to-purple-600"   label="Heures d'apprentissage" valeur={stats.heures_apprises}  suffix="h"     delay={0.08} />
        <StatCard icon="fa-award"        gradient="from-amber-400 to-orange-500"    label="Certificats obtenus"    valeur={stats.certificats}      suffix=""      delay={0.16} />
        <StatCard icon="fa-circle-check" gradient="from-emerald-500 to-teal-600"    label="Modules validés"        valeur={stats.modules_valides}  suffix=""      delay={0.24} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-extrabold text-[#021024] text-lg">Cours en cours</h2>
            <Link to="/formations" className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1">
              Explorer le catalogue <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
          {inscriptions.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <i className="fa-solid fa-book-open text-slate-300 text-2xl" />
              </div>
              <p className="font-bold text-[#021024]">Aucun cours en cours</p>
              <p className="text-sm text-slate-400 mt-1 mb-5">Explorez notre catalogue pour commencer</p>
              <Link to="/formations" className="px-5 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
                Voir les formations
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {inscriptions.slice(0, 4).map((ins, i) => (
                <CourseLigne key={ins.inscription_id} ins={ins} index={i} />
              ))}
              {inscriptions.length > 4 && (
                <button onClick={() => onNav("cours")} className="w-full py-2.5 text-sm font-semibold text-[#2563EB] hover:bg-blue-50 rounded-xl transition-colors">
                  Voir tous les {inscriptions.length} cours →
                </button>
              )}
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.38 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="mb-5">
            <h2 className="font-extrabold text-[#021024] text-lg">Activité</h2>
            <p className="text-xs text-slate-400 mt-0.5">7 derniers jours</p>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={activite} margin={{ top:5, right:4, left:-28, bottom:0 }}>
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2563EB" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="jour" tick={{ fontSize:10, fill:"#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:10, fill:"#94a3b8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="sessions" stroke="#2563EB" strokeWidth={2.5} fill="url(#blueGrad)"
                dot={{ fill:"#2563EB", r:3, strokeWidth:0 }} activeDot={{ r:5, fill:"#2563EB" }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-center">
            <div>
              <p className="text-2xl font-extrabold text-[#021024]">{sessTotal}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Sessions totales</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#021024]">{joursAct}j</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Jours actifs</p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

// ════════════════════════════════════════════════════════════
//  COMPOSANT PARTAGÉ — LIGNE DE COURS
// ════════════════════════════════════════════════════════════
function CourseLigne({ ins, index }) {
  const g   = GRADIENTS[index % GRADIENTS.length];
  const pct = ins.progression ?? 0;
  const statutStyle = {
    en_cours:  "bg-blue-100 text-[#2563EB]",
    termine:   "bg-emerald-100 text-emerald-600",
    abandonne: "bg-red-100 text-red-500",
  }[ins.statut] ?? "bg-slate-100 text-slate-500";
  const statutLabel = { en_cours:"En cours", termine:"Terminé", abandonne:"Abandonné" }[ins.statut] ?? ins.statut;

  return (
    <motion.div
      initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }}
      transition={{ delay: index * 0.06 }}
      className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-white hover:shadow-md transition-all group"
    >
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${g} flex items-center justify-center flex-shrink-0`}>
        <i className="fa-solid fa-book-open text-white text-lg" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-[#021024] truncate group-hover:text-[#2563EB] transition-colors">
          {ins.formation_titre}
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5 truncate">{ins.Nom_Univ}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width:0 }} animate={{ width:`${pct}%` }}
              transition={{ duration:1, delay:0.3 + index*0.06 }}
              className={`h-full rounded-full bg-gradient-to-r ${g}`}
            />
          </div>
          <span className="text-[11px] font-bold text-slate-500 flex-shrink-0">{pct}%</span>
        </div>
        <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400">
          <span><i className="fa-solid fa-layer-group mr-1" />{ins.modules_valides}/{ins.total_modules} modules</span>
          {ins.Duree_Formation && <span><i className="fa-solid fa-clock mr-1" />{ins.Duree_Formation}</span>}
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${statutStyle}`}>{statutLabel}</span>
        <Link
          to={`/formation/${ins.Formation_ID}/apprendre`}
          className="flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] hover:underline"
        >
          Continuer <i className="fa-solid fa-arrow-right text-[9px]" />
        </Link>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  VUE MES COURS
// ════════════════════════════════════════════════════════════
function VueMesCours() {
  const [cours,      setCours]      = useState([]);
  const [chargement, setChargement] = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    api.get("/api/etudiant/mes-cours")
      .then(({ data }) => setCours(data.data ?? []))
      .catch(() => toast.error("Impossible de charger vos cours."))
      .finally(() => setChargement(false));
  }, []);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-[#021024]">Mes Cours</h1>
        <p className="text-slate-400 text-sm mt-1">Retrouvez toutes vos formations en cours</p>
      </div>

      {chargement ? (
        <SqCourseCards n={4} />
      ) : cours.length === 0 ? (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
          className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#C1E8FF] to-blue-100 flex items-center justify-center mb-6">
            <i className="fa-solid fa-book-open text-[#2563EB] text-4xl" />
          </div>
          <h2 className="text-xl font-extrabold text-[#021024] mb-2">Aucun cours pour le moment</h2>
          <p className="text-slate-400 text-sm max-w-sm mb-8">
            Inscrivez-vous à votre première formation et commencez votre parcours d'excellence.
          </p>
          <Link to="/formations"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-[#2563EB]/25">
            <i className="fa-solid fa-compass" />
            Explorer le catalogue
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-slate-500 mb-4">
            <span className="font-bold text-[#021024]">{cours.length}</span> formation{cours.length > 1 ? "s" : ""} en cours
          </p>
          {cours.map((ins, i) => <CourseLigne key={ins.inscription_id} ins={ins} index={i} />)}
        </div>
      )}
    </>
  );
}

// ════════════════════════════════════════════════════════════
//  VUE PROFIL
// ════════════════════════════════════════════════════════════
function ChampProfil({ label, icon, error, children }) {
  return (
    <div>
      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block">{label}</label>
      <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-white transition-all
        ${error ? "border-red-300 ring-2 ring-red-100" : "border-slate-200 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/10"}`}>
        <i className={`fa-solid ${icon} text-sm text-slate-300 group-focus-within:text-[#2563EB]`} />
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }}
            className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1">
            <i className="fa-solid fa-triangle-exclamation text-[10px]" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function VueProfil({ utilisateur, onUpdate }) {
  const [form,   setForm]   = useState({ nom: utilisateur.nom, prenom: utilisateur.prenom, email: utilisateur.email });
  const [mdp,    setMdp]    = useState({ actuel: "", nouveau: "", confirmer: "" });
  const [errInfo, setErrInfo] = useState({});
  const [errMdp,  setErrMdp]  = useState({});
  const [savingInfo, setSavingInfo] = useState(false);
  const [savingMdp,  setSavingMdp]  = useState(false);

  const setF = (k) => (e) => { setForm(f => ({...f,[k]:e.target.value})); setErrInfo(er=>({...er,[k]:""})); };
  const setM = (k) => (e) => { setMdp(m  => ({...m,[k]:e.target.value})); setErrMdp(er=>({...er,[k]:""})); };

  const sauvegarderInfo = async (ev) => {
    ev.preventDefault();
    setSavingInfo(true);
    try {
      const { data } = await api.put("/api/etudiant/profil", form);
      if (data.success) {
        toast.success(data.message);
        localStorage.setItem("senelearn_user", JSON.stringify({...data.utilisateur}));
        onUpdate(data.utilisateur);
      } else {
        setErrInfo(data.erreurs ?? {});
        toast.error(data.message ?? "Erreur de mise à jour.");
      }
    } catch (err) {
      const d = err.response?.data;
      setErrInfo(d?.erreurs ?? {});
      toast.error(d?.message ?? "Erreur serveur.");
    } finally { setSavingInfo(false); }
  };

  const changerMdp = async (ev) => {
    ev.preventDefault();
    setSavingMdp(true);
    try {
      const { data } = await api.put("/api/etudiant/mot-de-passe", mdp);
      if (data.success) {
        toast.success(data.message);
        setMdp({ actuel: "", nouveau: "", confirmer: "" });
      } else {
        setErrMdp(data.erreurs ?? {});
        toast.error(data.message ?? "Erreur.");
      }
    } catch (err) {
      const d = err.response?.data;
      setErrMdp(d?.erreurs ?? {});
      toast.error(d?.message ?? "Erreur serveur.");
    } finally { setSavingMdp(false); }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-[#021024]">Mon Profil</h1>
        <p className="text-slate-400 text-sm mt-1">Gérez vos informations personnelles et sécurité</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Avatar header */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
          className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2563EB] to-blue-700 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-[#2563EB]/25">
              {form.prenom?.[0]}{form.nom?.[0]}
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center shadow-sm cursor-pointer hover:bg-slate-50">
              <i className="fa-solid fa-camera text-[10px] text-slate-400" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#021024]">{form.prenom} {form.nom}</h2>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C1E8FF] text-[#2563EB] text-xs font-bold mt-1">
              <i className="fa-solid fa-user-graduate text-[10px]" /> Étudiant
            </span>
            <p className="text-xs text-slate-400 mt-1">{utilisateur.email}</p>
          </div>
        </motion.div>

        {/* Informations personnelles */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.08 }}
          className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#C1E8FF] flex items-center justify-center">
              <i className="fa-solid fa-user text-[#2563EB] text-sm" />
            </div>
            <h3 className="font-extrabold text-[#021024]">Informations personnelles</h3>
          </div>
          <form onSubmit={sauvegarderInfo} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <ChampProfil label="Nom" icon="fa-user" error={errInfo.nom}>
                <input type="text" value={form.nom} onChange={setF("nom")} placeholder="Diallo"
                  className="flex-1 text-sm text-[#021024] bg-transparent outline-none placeholder-slate-300" />
              </ChampProfil>
              <ChampProfil label="Prénom" icon="fa-user" error={errInfo.prenom}>
                <input type="text" value={form.prenom} onChange={setF("prenom")} placeholder="Aminata"
                  className="flex-1 text-sm text-[#021024] bg-transparent outline-none placeholder-slate-300" />
              </ChampProfil>
            </div>
            <ChampProfil label="Adresse email" icon="fa-envelope" error={errInfo.email}>
              <input type="email" value={form.email} onChange={setF("email")} placeholder="email@exemple.sn"
                className="flex-1 text-sm text-[#021024] bg-transparent outline-none placeholder-slate-300" />
            </ChampProfil>
            <div className="pt-2">
              <motion.button type="submit" disabled={savingInfo}
                whileHover={!savingInfo ? { scale:1.02 } : {}} whileTap={!savingInfo ? { scale:0.98 } : {}}
                className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-xl font-semibold text-sm hover:bg-blue-700 disabled:opacity-60 transition-all shadow-md shadow-[#2563EB]/20">
                {savingInfo ? <><i className="fa-solid fa-spinner fa-spin" /> Sauvegarde…</> : <><i className="fa-solid fa-floppy-disk" /> Sauvegarder</>}
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Sécurité */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.16 }}
          className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
              <i className="fa-solid fa-shield-halved text-amber-500 text-sm" />
            </div>
            <h3 className="font-extrabold text-[#021024]">Sécurité</h3>
          </div>
          <form onSubmit={changerMdp} className="space-y-4">
            <ChampProfil label="Mot de passe actuel" icon="fa-lock" error={errMdp.actuel}>
              <input type="password" value={mdp.actuel} onChange={setM("actuel")} placeholder="Votre mot de passe actuel"
                className="flex-1 text-sm text-[#021024] bg-transparent outline-none placeholder-slate-300" />
            </ChampProfil>
            <ChampProfil label="Nouveau mot de passe" icon="fa-key" error={errMdp.nouveau}>
              <input type="password" value={mdp.nouveau} onChange={setM("nouveau")} placeholder="Min. 8 car., majuscule, chiffre"
                className="flex-1 text-sm text-[#021024] bg-transparent outline-none placeholder-slate-300" />
            </ChampProfil>
            <ChampProfil label="Confirmer le mot de passe" icon="fa-shield-halved" error={errMdp.confirmer}>
              <input type="password" value={mdp.confirmer} onChange={setM("confirmer")} placeholder="Répétez le nouveau mot de passe"
                className="flex-1 text-sm text-[#021024] bg-transparent outline-none placeholder-slate-300" />
            </ChampProfil>
            <div className="pt-2">
              <motion.button type="submit" disabled={savingMdp}
                whileHover={!savingMdp ? { scale:1.02 } : {}} whileTap={!savingMdp ? { scale:0.98 } : {}}
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-xl font-semibold text-sm hover:bg-amber-600 disabled:opacity-60 transition-all shadow-md shadow-amber-500/20">
                {savingMdp ? <><i className="fa-solid fa-spinner fa-spin" /> Modification…</> : <><i className="fa-solid fa-lock" /> Changer le mot de passe</>}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </>
  );
}

// ════════════════════════════════════════════════════════════
//  VUE CERTIFICATS — réelle
// ════════════════════════════════════════════════════════════
function CarteCertificat({ cert, index }) {
  const [telechargement, setTelechargement] = useState(false);

  const telecharger = useCallback(async () => {
    setTelechargement(true);
    try {
      const { generateCertificatePDF } = await import("../utils/generateCertificatePDF");
      generateCertificatePDF(cert);
    } catch {
      toast.error("Erreur lors de la génération du PDF.");
    } finally {
      setTelechargement(false);
    }
  }, [cert]);

  const partagerLinkedIn = () => {
    const texte = encodeURIComponent(
      `Je viens d'obtenir mon certificat "${cert.formation_titre}" sur SeneLearn Elite ! 🎓 Code : ${cert.code_unique}`
    );
    window.open(`https://www.linkedin.com/shareArticle?mini=true&summary=${texte}`, "_blank");
  };

  const dateStr = cert.date_emission
    ? new Date(cert.date_emission).toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-all group"
    >
      {/* Gradient header */}
      <div className="relative bg-gradient-to-br from-[#021024] to-[#0f2044] px-6 pt-6 pb-8">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#2563EB]/10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-amber-500/10 translate-y-1/2 -translate-x-1/2" />

        <div className="relative flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-[10px] font-bold mb-3">
              <i className="fa-solid fa-certificate text-[9px]" /> Certifié
            </span>
            <h3 className="text-white font-extrabold text-base leading-snug pr-4 group-hover:text-[#C1E8FF] transition-colors">
              {cert.formation_titre}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#2563EB] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2563EB]/40">
            <i className="fa-solid fa-graduation-cap text-white text-lg" />
          </div>
        </div>

        {/* Gold accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400" />
      </div>

      {/* Body */}
      <div className="px-6 py-5">
        <div className="space-y-2 mb-5">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <i className="fa-solid fa-university w-4 text-slate-300" />
            <span className="font-medium">{cert.universite}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <i className="fa-solid fa-user-tie w-4 text-slate-300" />
            <span>{cert.formateur_nom}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <i className="fa-solid fa-calendar w-4 text-slate-300" />
            <span>{dateStr}</span>
          </div>
          {cert.Duree_Formation && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <i className="fa-solid fa-clock w-4 text-slate-300" />
              <span>{cert.Duree_Formation}</span>
            </div>
          )}
        </div>

        {/* Verification code */}
        <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 mb-4">
          <p className="text-[10px] text-slate-400 font-medium mb-0.5 uppercase tracking-wider">Code de vérification</p>
          <p className="text-xs font-mono font-bold text-[#021024] tracking-widest">{cert.code_unique}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <motion.button
            onClick={telecharger} disabled={telechargement}
            whileHover={!telechargement ? { scale: 1.02 } : {}}
            whileTap={!telechargement ? { scale: 0.98 } : {}}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-bold hover:bg-blue-700 disabled:opacity-60 transition-all shadow-md shadow-[#2563EB]/20"
          >
            {telechargement
              ? <><i className="fa-solid fa-spinner fa-spin text-xs" /> PDF…</>
              : <><i className="fa-solid fa-download text-xs" /> Télécharger</>
            }
          </motion.button>
          <motion.button
            onClick={partagerLinkedIn}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0077B5] text-white rounded-xl text-sm font-bold hover:bg-[#006097] transition-all shadow-md shadow-[#0077B5]/20"
            title="Partager sur LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in text-sm" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function SqCertificats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {[1,2].map(i => (
        <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden animate-pulse">
          <div className="h-32 bg-slate-100" />
          <div className="p-6 space-y-3">
            <div className="h-4 bg-slate-100 rounded-full w-3/4" />
            <div className="h-3 bg-slate-100 rounded-full w-1/2" />
            <div className="h-10 bg-slate-100 rounded-xl mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}

function VueCertificats() {
  const [certificats,  setCertificats]  = useState([]);
  const [chargement,   setChargement]   = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    api.get("/api/etudiant/certificats")
      .then(({ data }) => setCertificats(data.certificats ?? []))
      .catch(() => toast.error("Impossible de charger les certificats."))
      .finally(() => setChargement(false));
  }, []);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-[#021024]">Mes Certificats</h1>
        <p className="text-slate-400 text-sm mt-1">Vos diplômes de réussite, prêts à être partagés</p>
      </div>

      {chargement ? (
        <SqCertificats />
      ) : certificats.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center">
          <div className="relative mb-6">
            <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
              <i className="fa-solid fa-certificate text-amber-500 text-5xl" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-lock text-white text-sm" />
            </div>
          </div>
          <h2 className="text-xl font-extrabold text-[#021024] mb-2">Votre premier certificat vous attend</h2>
          <p className="text-slate-400 text-sm max-w-sm mb-8 leading-relaxed">
            Terminez toutes les leçons et validez les quiz d'une formation pour débloquer votre certificat reconnu par votre université.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <Link to="/formations"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-[#2563EB]/25">
              <i className="fa-solid fa-compass" /> Explorer le catalogue
            </Link>
          </div>
        </motion.div>
      ) : (
        <>
          <p className="text-sm text-slate-500 mb-6">
            <span className="font-bold text-[#021024]">{certificats.length}</span> certificat{certificats.length > 1 ? "s" : ""} obtenu{certificats.length > 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {certificats.map((cert, i) => (
              <CarteCertificat key={cert.id} cert={cert} index={i} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

// ════════════════════════════════════════════════════════════
//  PAGE PRINCIPALE
// ════════════════════════════════════════════════════════════
export default function DashboardEtudiant() {
  const navigate = useNavigate();
  const [actif,      setActif]      = useState("dashboard");
  const [donnees,    setDonnees]    = useState(null);
  const [utilisateur, setUtilisateur] = useState(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    api.get("/api/etudiant/dashboard")
      .then(({ data }) => {
        if (data.success) {
          setDonnees(data);
          setUtilisateur(data.utilisateur);
        } else {
          navigate("/connexion");
        }
      })
      .catch(() => navigate("/connexion"))
      .finally(() => setChargement(false));
  }, []);

  const deconnecter = () => {
    localStorage.removeItem("senelearn_token");
    localStorage.removeItem("senelearn_user");
    navigate("/connexion");
  };

  if (chargement) {
    return (
      <div className="min-h-screen bg-slate-50 flex">
        <div className="w-64 min-h-screen bg-white border-r border-slate-100 animate-pulse" />
        <main className="flex-1 p-8">
          <div className="h-8 bg-slate-100 rounded-full w-64 mb-8 animate-pulse" />
          <SqStatCards />
          <SqCourseCards n={3} />
        </main>
      </div>
    );
  }

  const vues = {
    dashboard:   <VueDashboard donnees={donnees} onNav={setActif} />,
    cours:       <VueMesCours />,
    certificats: <VueCertificats />,
    profil:      <VueProfil utilisateur={utilisateur} onUpdate={(u) => setUtilisateur(u)} />,
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        actif={actif}
        onNav={setActif}
        utilisateur={utilisateur}
        onDeconnexion={deconnecter}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={actif}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {vues[actif]}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
