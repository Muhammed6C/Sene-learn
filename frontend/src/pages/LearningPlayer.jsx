import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../utils/api";
import QuizPlayer from "./QuizPlayer";

// ════════════════════════════════════════════════════════════
//  CONFETTI BURST
// ════════════════════════════════════════════════════════════
const COLORS = ["#2563EB","#10B981","#F59E0B","#EF4444","#8B5CF6","#EC4899","#06B6D4"];
function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * 360;
        const dist  = 120 + Math.random() * 100;
        return (
          <motion.div key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * dist,
              y: Math.sin((angle * Math.PI) / 180) * dist - 40,
              opacity: 0, scale: 0,
              rotate: Math.random() * 540 - 270,
            }}
            transition={{ duration: 0.9, ease: "easeOut", delay: Math.random() * 0.1 }}
            style={{ backgroundColor: COLORS[i % COLORS.length], position: "absolute" }}
            className="w-2.5 h-2.5 rounded-sm"
          />
        );
      })}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  ICÔNE STATUT LEÇON
// ════════════════════════════════════════════════════════════
function IconeStatut({ completee, active }) {
  if (active)
    return (
      <div className="w-5 h-5 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2563EB]/40">
        <div className="w-2 h-2 rounded-full bg-white" />
      </div>
    );
  if (completee)
    return (
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
        className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
        <i className="fa-solid fa-check text-white text-[8px]" />
      </motion.div>
    );
  return <div className="w-5 h-5 rounded-full border-2 border-slate-600 flex-shrink-0" />;
}

// ════════════════════════════════════════════════════════════
//  ITEM LEÇON
// ════════════════════════════════════════════════════════════
function LeconItem({ lecon, active, completee, onClick, itemRef }) {
  return (
    <button ref={active ? itemRef : null} onClick={() => onClick(lecon)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group ${
        active
          ? "bg-[#2563EB]/20 border border-[#2563EB]/40"
          : "hover:bg-white/5 border border-transparent"
      }`}
    >
      <IconeStatut completee={completee} active={active} />
      <div className="flex-1 min-w-0">
        <p className={`text-[13px] leading-snug truncate transition-colors ${
          active ? "text-white font-semibold" : "text-slate-400 group-hover:text-slate-200"
        }`}>
          {lecon.Titre_Lecon}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <i className={`fa-solid ${lecon.type === "video" ? "fa-play" : "fa-file-lines"} text-[9px] ${
            active ? "text-[#2563EB]" : "text-slate-600"
          }`} />
          <span className="text-[10px] text-slate-600 capitalize">{lecon.type}</span>
          {lecon.duree_minutes > 0 && (
            <span className="text-[10px] text-slate-600">{lecon.duree_minutes} min</span>
          )}
        </div>
      </div>
    </button>
  );
}

// ════════════════════════════════════════════════════════════
//  MODULE ACCORDÉON
// ════════════════════════════════════════════════════════════
function ModuleAccordeon({ module, leconActiveId, completion, onLeconClick, itemRef, index, onQuizClick }) {
  const done     = module.lecons.filter(l => completion[l.Lecon_ID]).length;
  const total    = module.lecons.length;
  const pct      = total > 0 ? Math.round(done / total * 100) : 0;
  const hasActive = module.lecons.some(l => String(l.Lecon_ID) === String(leconActiveId));
  const [open, setOpen] = useState(hasActive || index === 0);

  const hasQuiz   = !!module.quiz;
  const quizPasse = module.quiz_resultat?.reussi == 1;
  const allDone   = total > 0 && done === total;

  return (
    <div className="border-b border-white/5 last:border-0">
      <button onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-white/5 transition-colors text-left group">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold transition-colors ${
          pct === 100 ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-slate-500 group-hover:bg-white/10"
        }`}>
          {pct === 100 ? <i className="fa-solid fa-check" /> : <span>{index + 1}</span>}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-slate-200 truncate leading-snug">{module.Titre}</p>
          <p className="text-[10px] text-slate-600 mt-0.5">{done}/{total} leçons</p>
        </div>
        <motion.i animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}
          className="fa-solid fa-chevron-down text-[10px] text-slate-600 flex-shrink-0" />
      </button>

      <div className="mx-4 mb-1 h-px bg-white/5 rounded-full overflow-hidden">
        <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }}
          className="h-full bg-[#2563EB]/60" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
            <div className="px-2 pb-2 space-y-0.5">
              {module.lecons.map(lecon => (
                <LeconItem key={lecon.Lecon_ID} lecon={lecon}
                  active={String(lecon.Lecon_ID) === String(leconActiveId)}
                  completee={!!completion[lecon.Lecon_ID]}
                  onClick={onLeconClick} itemRef={itemRef} />
              ))}
            </div>

            {/* Quiz button — shown when all lessons are done + quiz exists */}
            {hasQuiz && allDone && (
              <div className="px-3 pb-3">
                <motion.button
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  onClick={() => onQuizClick(module)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    quizPasse
                      ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 cursor-default"
                      : "bg-[#2563EB]/15 border border-[#2563EB]/30 text-[#2563EB] hover:bg-[#2563EB]/25"
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    quizPasse ? "bg-emerald-500/20" : "bg-[#2563EB]/20"
                  }`}>
                    <i className={`fa-solid ${quizPasse ? "fa-check" : "fa-circle-question"} text-xs`} />
                  </div>
                  <span className="flex-1 text-left leading-tight">
                    {quizPasse ? "Quiz validé ✓" : "Passer le quiz du module"}
                  </span>
                  {!quizPasse && <i className="fa-solid fa-arrow-right text-xs opacity-60" />}
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  CONTENU SIDEBAR (partagé desktop + drawer)
// ════════════════════════════════════════════════════════════
function SidebarContenu({ modules, leconActiveId, completion, onLeconClick, itemRef, onQuizClick }) {
  const totalLecons = modules.flatMap(m => m.lecons).length;
  const doneCount   = Object.keys(completion).length;
  const globalPct   = totalLecons > 0 ? Math.round(doneCount / totalLecons * 100) : 0;

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 border-b border-white/5 flex-shrink-0">
        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-3">Plan du cours</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div animate={{ width: `${globalPct}%` }} transition={{ duration: 0.6 }}
              className="h-full bg-[#2563EB] rounded-full" />
          </div>
          <span className="text-xs font-extrabold text-[#2563EB] flex-shrink-0">{globalPct}%</span>
        </div>
        <p className="text-[10px] text-slate-600 mt-1">{doneCount}/{totalLecons} leçons terminées</p>
      </div>

      <div className="flex-1 overflow-y-auto py-1">
        {modules.map((mod, i) => (
          <ModuleAccordeon key={mod.Module_ID} module={mod} leconActiveId={leconActiveId}
            completion={completion} onLeconClick={onLeconClick} itemRef={itemRef} index={i}
            onQuizClick={onQuizClick} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  LECTEUR VIDÉO YOUTUBE
// ════════════════════════════════════════════════════════════
function LecteurVideo({ url }) {
  const toEmbed = (u) => {
    if (!u) return null;
    if (u.includes("/embed/")) return u;
    const m = u.match(/(?:v=|youtu\.be\/)([^&?]+)/);
    return m ? `https://www.youtube.com/embed/${m[1]}?rel=0&modestbranding=1&color=white` : u;
  };
  const embed = toEmbed(url);
  if (!embed)
    return (
      <div className="flex items-center justify-center h-56 bg-slate-900 text-slate-500">
        <div className="text-center">
          <i className="fa-solid fa-video-slash text-3xl mb-2" />
          <p className="text-sm">Vidéo non disponible</p>
        </div>
      </div>
    );
  return (
    <div className="relative w-full bg-black" style={{ paddingBottom: "56.25%" }}>
      <iframe src={embed} className="absolute inset-0 w-full h-full" frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen title="Leçon vidéo" />
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  PAGE PRINCIPALE — LEARNING PLAYER
// ════════════════════════════════════════════════════════════
export default function LearningPlayer() {
  const { formationId, leconId: leconIdParam } = useParams();
  const navigate = useNavigate();

  const [courseData,      setCourseData]      = useState(null);
  const [leconActive,     setLeconActive]     = useState(null);
  const [completion,      setCompletion]      = useState({});
  const [chargement,      setChargement]      = useState(true);
  const [terminerLoading, setTerminerLoading] = useState(false);
  const [confetti,        setConfetti]        = useState(false);
  const [drawerOpen,      setDrawerOpen]      = useState(false);
  const [quizActif,       setQuizActif]       = useState(null); // { quiz, moduleTitre }
  const [quizLoading,     setQuizLoading]     = useState(false);

  const itemRef   = useRef(null);
  const sidebarRef = useRef(null);

  // ── Chargement ────────────────────────────────────────────
  useEffect(() => {
    api.get(`/api/formation/${formationId}/apprendre`)
      .then(({ data }) => {
        if (!data.success) { navigate("/dashboard"); return; }
        setCourseData(data);

        const toutesLecons = data.modules.flatMap(m => m.lecons);
        if (!toutesLecons.length) return;

        // Reconstruction de la map de complétion
        const comp = {};
        toutesLecons.forEach(l => { if (l.completee) comp[l.Lecon_ID] = true; });
        setCompletion(comp);

        // Détermination de la leçon initiale
        let init = toutesLecons[0];
        if (leconIdParam) {
          const found = toutesLecons.find(l => String(l.Lecon_ID) === leconIdParam);
          if (found) init = found;
        } else if (data.derniere_lecon_id) {
          const found = toutesLecons.find(l => String(l.Lecon_ID) === String(data.derniere_lecon_id));
          if (found) init = found;
        } else {
          const first = toutesLecons.find(l => !l.completee);
          if (first) init = first;
        }
        setLeconActive(init);
      })
      .catch(() => toast.error("Impossible de charger le cours."))
      .finally(() => setChargement(false));
  }, [formationId]);

  // ── Auto-scroll sidebar vers leçon active ────────────────
  useEffect(() => {
    if (itemRef.current) {
      setTimeout(() => itemRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 250);
    }
  }, [leconActive]);

  // ── Navigation entre leçons ───────────────────────────────
  const changerLecon = useCallback((lecon) => {
    setLeconActive(lecon);
    setDrawerOpen(false);
    navigate(`/formation/${formationId}/apprendre/${lecon.Lecon_ID}`, { replace: true });
  }, [formationId, navigate]);

  const toutesLecons = courseData?.modules.flatMap(m => m.lecons) ?? [];
  const idxActif     = leconActive ? toutesLecons.findIndex(l => String(l.Lecon_ID) === String(leconActive.Lecon_ID)) : -1;
  const leconPrec    = idxActif > 0 ? toutesLecons[idxActif - 1] : null;
  const leconSuiv    = idxActif < toutesLecons.length - 1 ? toutesLecons[idxActif + 1] : null;

  // ── Marquer comme terminée ────────────────────────────────
  const marquerTerminee = useCallback(async () => {
    if (!leconActive || !courseData?.inscription_id || completion[leconActive.Lecon_ID]) return;

    setTerminerLoading(true);
    try {
      const { data } = await api.post("/api/lecon/terminer", {
        lecon_id:     leconActive.Lecon_ID,
        formation_id: parseInt(formationId),
      });
      if (data.success) {
        setCompletion(c => ({ ...c, [leconActive.Lecon_ID]: true }));
        setConfetti(true);
        setTimeout(() => setConfetti(false), 1000);
        toast.success(`✅ Leçon terminée — ${data.progression}% du cours complété`);
        if (leconSuiv) setTimeout(() => changerLecon(leconSuiv), 1800);
      }
    } catch {
      toast.error("Erreur lors de la mise à jour.");
    } finally {
      setTerminerLoading(false);
    }
  }, [leconActive, courseData, completion, formationId, leconSuiv, changerLecon]);

  // ── Ouvrir le quiz d'un module ───────────────────────────
  const ouvrirQuiz = useCallback(async (module) => {
    if (quizLoading) return;
    if (module.quiz_resultat?.reussi == 1) return; // already passed
    setQuizLoading(true);
    setDrawerOpen(false);
    try {
      const { data } = await api.get(`/api/quiz/module/${module.Module_ID}`);
      if (data.success) {
        setQuizActif({ quiz: data.quiz, moduleTitre: module.Titre });
      } else {
        toast.error(data.message ?? "Quiz introuvable.");
      }
    } catch {
      toast.error("Impossible de charger le quiz.");
    } finally {
      setQuizLoading(false);
    }
  }, [quizLoading]);

  const quizSucces = useCallback((resultat) => {
    setQuizActif(null);
    // Refresh course data to update quiz_resultat on module
    api.get(`/api/formation/${formationId}/apprendre`).then(({ data }) => {
      if (data.success) setCourseData(data);
    });
    if (resultat?.certificat) {
      toast.success("🏆 Certificat débloqué ! Disponible dans votre Dashboard.", { duration: 6000 });
    }
  }, [formationId]);

  // ── États de chargement et d'erreur ──────────────────────
  if (chargement) return (
    <div className="h-screen bg-[#021024] flex items-center justify-center">
      <div className="text-center">
        <i className="fa-solid fa-spinner fa-spin text-[#2563EB] text-4xl" />
        <p className="text-slate-400 text-sm mt-4">Chargement du cours…</p>
      </div>
    </div>
  );

  if (!courseData) return (
    <div className="h-screen bg-[#021024] flex items-center justify-center">
      <div className="text-center">
        <i className="fa-solid fa-triangle-exclamation text-red-400 text-3xl mb-4" />
        <p className="text-slate-300 mb-5">Impossible de charger le cours.</p>
        <Link to="/dashboard" className="px-5 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-semibold">
          Retour au Dashboard
        </Link>
      </div>
    </div>
  );

  const { formation, modules } = courseData;
  const totalLecons  = toutesLecons.length;
  const doneCount    = Object.keys(completion).length;
  const globalPct    = totalLecons > 0 ? Math.round(doneCount / totalLecons * 100) : 0;
  const estTerminee  = leconActive && !!completion[leconActive.Lecon_ID];
  const isVideo      = leconActive?.type === "video";

  return (
    <div className="h-screen bg-[#0a0f1e] flex flex-col overflow-hidden font-['Inter',sans-serif]">
      {confetti && <Confetti />}

      {/* ══ QUIZ OVERLAY ════════════════════════════════════ */}
      <AnimatePresence>
        {quizActif && (
          <QuizPlayer
            quiz={quizActif.quiz}
            formationId={parseInt(formationId)}
            moduleTitre={quizActif.moduleTitre}
            onClose={() => setQuizActif(null)}
            onSuccess={quizSucces}
          />
        )}
      </AnimatePresence>

      {/* Quiz loading spinner */}
      <AnimatePresence>
        {quizLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-[#0d1421] rounded-2xl p-6 border border-white/10 text-center">
              <i className="fa-solid fa-spinner fa-spin text-[#2563EB] text-2xl mb-3 block" />
              <p className="text-slate-300 text-sm font-medium">Chargement du quiz…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ HEADER ══════════════════════════════════════════ */}
      <header className="flex-shrink-0 h-14 bg-[#021024]/95 backdrop-blur-md border-b border-white/10 flex items-center gap-3 px-4 z-20 shadow-xl">
        {/* Hamburger mobile */}
        <button onClick={() => setDrawerOpen(v => !v)}
          className="xl:hidden w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
          <i className="fa-solid fa-bars-staggered text-sm" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center shadow-lg shadow-[#2563EB]/30">
            <i className="fa-solid fa-graduation-cap text-white text-xs" />
          </div>
          <span className="hidden md:block text-sm font-extrabold text-white tracking-tight">SeneLearn</span>
        </Link>

        <i className="fa-solid fa-chevron-right text-slate-700 text-[10px] hidden md:block" />

        {/* Breadcrumb */}
        <div className="flex-1 min-w-0 hidden sm:flex items-center gap-2">
          <span className="text-slate-500 text-xs truncate max-w-[180px] xl:max-w-xs">{formation.Libelle}</span>
          <i className="fa-solid fa-chevron-right text-slate-700 text-[10px] flex-shrink-0" />
          <span className="text-slate-200 text-xs font-medium truncate">{leconActive?.Titre_Lecon}</span>
        </div>

        {/* Barre de progression header */}
        <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
          <span className="text-[11px] text-slate-500">{doneCount}/{totalLecons}</span>
          <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div animate={{ width: `${globalPct}%` }} transition={{ duration: 0.5 }}
              className="h-full bg-[#2563EB] rounded-full" />
          </div>
          <span className="text-[11px] font-bold text-[#2563EB]">{globalPct}%</span>
        </div>

        <Link to="/dashboard"
          className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold hover:bg-white/10 transition-all">
          <i className="fa-solid fa-right-from-bracket text-xs" />
          <span className="hidden sm:block">Quitter</span>
        </Link>
      </header>

      {/* ══ CORPS ═══════════════════════════════════════════ */}
      <div className="flex flex-1 overflow-hidden relative">

        {/* ── Sidebar desktop ── */}
        <aside ref={sidebarRef}
          className="hidden xl:flex w-80 flex-shrink-0 bg-[#0d1421]/80 backdrop-blur border-r border-white/5 flex-col overflow-hidden">
          <SidebarContenu modules={modules} leconActiveId={leconActive?.Lecon_ID}
            completion={completion} onLeconClick={changerLecon} itemRef={itemRef} onQuizClick={ouvrirQuiz} />
        </aside>

        {/* ── Drawer mobile ── */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="xl:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-30" />
              <motion.aside
                initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }}
                transition={{ type: "spring", damping: 28, stiffness: 220 }}
                className="xl:hidden fixed left-0 top-0 bottom-0 w-80 bg-[#0d1421] border-r border-white/5 flex flex-col z-40 shadow-2xl">
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5 flex-shrink-0">
                  <span className="text-white font-bold text-sm">Plan du cours</span>
                  <button onClick={() => setDrawerOpen(false)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10">
                    <i className="fa-solid fa-xmark text-sm" />
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <SidebarContenu modules={modules} leconActiveId={leconActive?.Lecon_ID}
                    completion={completion} onLeconClick={changerLecon} itemRef={itemRef} />
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* ── Zone de contenu ── */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div key={leconActive?.Lecon_ID}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }}>

                {/* Vidéo */}
                {isVideo && <LecteurVideo url={leconActive.URL_Video} />}

                {/* Contenu texte + titre */}
                <div className="max-w-3xl mx-auto px-6 py-8">
                  {!isVideo && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/25 text-[#2563EB] text-[11px] font-bold mb-4">
                      <i className="fa-solid fa-file-lines text-[10px]" /> Lecture
                    </span>
                  )}

                  <h1 className="text-xl md:text-2xl font-extrabold text-white leading-tight mb-3">
                    {leconActive?.Titre_Lecon}
                  </h1>

                  {leconActive?.duree_minutes > 0 && (
                    <div className="flex items-center gap-4 mb-6 text-xs text-slate-500">
                      <span><i className="fa-solid fa-clock mr-1.5" />{leconActive.duree_minutes} minutes</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        estTerminee ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                                    : "bg-white/5 text-slate-500 border border-white/5"
                      }`}>
                        {estTerminee ? "✓ Terminée" : "À faire"}
                      </span>
                    </div>
                  )}

                  {/* Description de la leçon */}
                  {leconActive?.Description && (
                    isVideo ? (
                      <p className="text-slate-400 text-sm leading-relaxed">{leconActive.Description}</p>
                    ) : (
                      <div
                        className="text-slate-300 leading-[1.8] text-[15px] space-y-4
                          [&_h2]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3
                          [&_h3]:text-slate-100 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2
                          [&_p]:text-slate-300 [&_p]:leading-[1.8]
                          [&_strong]:text-white [&_strong]:font-semibold
                          [&_em]:text-slate-200 [&_em]:italic
                          [&_pre]:bg-[#0d1421] [&_pre]:border [&_pre]:border-white/10 [&_pre]:rounded-xl [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:text-sm [&_pre]:my-4
                          [&_code]:text-[#2563EB] [&_code]:bg-[#2563EB]/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[13px]
                          [&_pre_code]:text-slate-300 [&_pre_code]:bg-transparent [&_pre_code]:p-0
                          [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1
                          [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1
                          [&_li]:text-slate-300
                          [&_blockquote]:border-l-4 [&_blockquote]:border-[#2563EB]/50 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-400 [&_blockquote]:my-4"
                        dangerouslySetInnerHTML={{ __html: leconActive.Description }}
                      />
                    )
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ══ BARRE D'ACTION ══════════════════════════════ */}
          <div className="flex-shrink-0 border-t border-white/10 bg-[#021024]/90 backdrop-blur-md px-4 md:px-8 py-4 shadow-xl">
            <div className="max-w-3xl mx-auto flex items-center gap-3 justify-between">

              {/* Précédent */}
              <button onClick={() => leconPrec && changerLecon(leconPrec)} disabled={!leconPrec}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm font-semibold hover:bg-white/5 hover:text-slate-200 disabled:opacity-25 disabled:cursor-not-allowed transition-all">
                <i className="fa-solid fa-arrow-left text-xs" />
                <span className="hidden sm:block">Précédent</span>
              </button>

              {/* Marquer terminé */}
              <motion.button onClick={marquerTerminee}
                disabled={estTerminee || terminerLoading || !courseData.inscription_id}
                whileHover={!estTerminee && !terminerLoading ? { scale: 1.03 } : {}}
                whileTap={!estTerminee && !terminerLoading ? { scale: 0.97 } : {}}
                className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg ${
                  estTerminee
                    ? "bg-emerald-500 text-white shadow-emerald-500/30 cursor-default"
                    : "bg-[#2563EB] text-white hover:bg-blue-600 shadow-[#2563EB]/30"
                } disabled:opacity-50`}>
                {terminerLoading ? (
                  <><i className="fa-solid fa-spinner fa-spin" /> Enregistrement…</>
                ) : estTerminee ? (
                  <><i className="fa-solid fa-circle-check" /> Terminée !</>
                ) : (
                  <><i className="fa-solid fa-flag-checkered" /> Marquer comme terminée</>
                )}
              </motion.button>

              {/* Suivant */}
              <button onClick={() => leconSuiv && changerLecon(leconSuiv)} disabled={!leconSuiv}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm font-semibold hover:bg-white/5 hover:text-slate-200 disabled:opacity-25 disabled:cursor-not-allowed transition-all">
                <span className="hidden sm:block">Suivant</span>
                <i className="fa-solid fa-arrow-right text-xs" />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
