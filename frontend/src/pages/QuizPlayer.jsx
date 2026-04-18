import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../utils/api";

// ════════════════════════════════════════════════════════════
//  CONFETTI BURST
// ════════════════════════════════════════════════════════════
const CONF_COLORS = ["#2563EB","#10B981","#F59E0B","#EF4444","#8B5CF6","#EC4899","#06B6D4","#F97316"];

function ConfettiQuiz() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[60] flex items-center justify-center">
      {Array.from({ length: 48 }).map((_, i) => {
        const angle = (i / 48) * 360;
        const dist  = 100 + Math.random() * 180;
        return (
          <motion.div key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * dist,
              y: Math.sin((angle * Math.PI) / 180) * dist - 60,
              opacity: 0, scale: 0,
              rotate: Math.random() * 720 - 360,
            }}
            transition={{ duration: 1.1, ease: "easeOut", delay: Math.random() * 0.15 }}
            style={{ backgroundColor: CONF_COLORS[i % CONF_COLORS.length], position: "absolute" }}
            className="w-3 h-3 rounded-sm"
          />
        );
      })}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  SCORE RING
// ════════════════════════════════════════════════════════════
function ScoreRing({ score, reussi }) {
  const r  = 54;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg width="144" height="144" className="rotate-[-90deg]">
        <circle cx="72" cy="72" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <motion.circle
          cx="72" cy="72" r={r} fill="none"
          stroke={reussi ? "#10B981" : "#F59E0B"}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${circ}`}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          className={`text-4xl font-extrabold ${reussi ? "text-emerald-400" : "text-amber-400"}`}
        >
          {score}%
        </motion.span>
        <span className="text-[10px] text-slate-500 mt-0.5">score</span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  QUIZ PLAYER
// ════════════════════════════════════════════════════════════
/**
 * Props:
 *  quiz        — { id, titre, seuil_reussite, total_points, questions: [{id, texte, reponses:[{id,texte}]}] }
 *  formationId — for soumettre + cert
 *  moduleTitre — displayed in header
 *  onClose()   — ferme sans résultat
 *  onSuccess(resultat) — appelé si reussi, avec { score, certificat }
 */
export default function QuizPlayer({ quiz, formationId, moduleTitre, onClose, onSuccess }) {
  const [questionIdx,  setQuestionIdx]  = useState(0);
  const [selections,   setSelections]   = useState({}); // question.id -> reponse.id
  const [phase,        setPhase]        = useState("quiz"); // "quiz" | "resultat"
  const [resultat,     setResultat]     = useState(null);
  const [submitting,   setSubmitting]   = useState(false);
  const [confetti,     setConfetti]     = useState(false);

  const questions = quiz.questions ?? [];
  const current   = questions[questionIdx];
  const total     = questions.length;
  const lastQ     = questionIdx === total - 1;
  const selected  = selections[current?.id];
  const allAnswered = questions.every(q => selections[q.id] !== undefined);

  const choisir = useCallback((repId) => {
    setSelections(s => ({ ...s, [current.id]: repId }));
  }, [current]);

  const suivant = () => {
    if (questionIdx < total - 1) setQuestionIdx(i => i + 1);
  };

  const precedent = () => {
    if (questionIdx > 0) setQuestionIdx(i => i - 1);
  };

  const soumettre = async () => {
    if (!allAnswered) {
      toast.error("Répondez à toutes les questions avant de soumettre.");
      return;
    }
    setSubmitting(true);
    try {
      const reponses = Object.entries(selections).map(([qid, rid]) => ({
        question_id: parseInt(qid),
        reponse_id:  parseInt(rid),
      }));
      const { data } = await api.post("/api/quiz/soumettre", {
        quiz_id:      quiz.id,
        formation_id: formationId,
        reponses,
      });
      if (data.success) {
        setResultat(data);
        setPhase("resultat");
        if (data.reussi) {
          setConfetti(true);
          setTimeout(() => setConfetti(false), 1500);
          toast.success(`🎉 Bravo ! ${data.score}% — Module validé !`);
        } else {
          toast(`Score : ${data.score}% — Il faut ${data.seuil}% pour valider.`, { icon: "📊" });
        }
      }
    } catch {
      toast.error("Erreur lors de la soumission.");
    } finally {
      setSubmitting(false);
    }
  };

  const recommencer = () => {
    setQuestionIdx(0);
    setSelections({});
    setPhase("quiz");
    setResultat(null);
  };

  const phasePct = Math.round(((questionIdx + (selected !== undefined ? 1 : 0)) / total) * 100);

  return (
    <>
      {confetti && <ConfettiQuiz />}

      {/* ── Backdrop ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
        onClick={phase === "quiz" ? undefined : onClose}
      />

      {/* ── Panel ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 30 }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        className="fixed inset-0 z-[55] flex items-center justify-center p-4"
        style={{ pointerEvents: "none" }}
      >
        <div className="w-full max-w-2xl bg-[#0d1421] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          style={{ pointerEvents: "auto", maxHeight: "90vh", display: "flex", flexDirection: "column" }}>

          {/* ── Header ──────────────────────────────────────── */}
          <div className="flex-shrink-0 px-6 pt-6 pb-4 border-b border-white/5">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/25 text-[#2563EB] text-[11px] font-bold mb-2">
                  <i className="fa-solid fa-circle-question text-[10px]" /> Quiz du module
                </span>
                <h2 className="text-white font-extrabold text-lg leading-snug">{quiz.titre}</h2>
                <p className="text-slate-500 text-xs mt-0.5">{moduleTitre} — Seuil : {quiz.seuil_reussite}%</p>
              </div>
              <button onClick={onClose}
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all flex-shrink-0">
                <i className="fa-solid fa-xmark text-sm" />
              </button>
            </div>

            {/* Progress bar */}
            {phase === "quiz" && (
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                  <span>Question {questionIdx + 1} / {total}</span>
                  <span>{phasePct}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div animate={{ width: `${phasePct}%` }} transition={{ duration: 0.4 }}
                    className="h-full bg-[#2563EB] rounded-full" />
                </div>
              </div>
            )}
          </div>

          {/* ── Body ────────────────────────────────────────── */}
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">

              {/* ═══ PHASE QUIZ ══════════════════════════════ */}
              {phase === "quiz" && current && (
                <motion.div key={`q-${questionIdx}`}
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }}
                  className="p-6"
                >
                  {/* Points badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/25 text-amber-400 text-[10px] font-bold">
                      {current.points} point{current.points > 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* Question */}
                  <p className="text-white font-semibold text-[17px] leading-snug mb-6">
                    {current.texte}
                  </p>

                  {/* Answers */}
                  <div className="space-y-3">
                    {current.reponses.map((rep, idx) => {
                      const isSelected = selected === rep.id;
                      const letter = ["A", "B", "C", "D"][idx] ?? String(idx + 1);
                      return (
                        <motion.button key={rep.id}
                          onClick={() => choisir(rep.id)}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-200 ${
                            isSelected
                              ? "bg-[#2563EB]/20 border-[#2563EB]/60 shadow-lg shadow-[#2563EB]/10"
                              : "bg-white/3 border-white/8 hover:bg-white/6 hover:border-white/15"
                          }`}
                        >
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-extrabold flex-shrink-0 transition-all ${
                            isSelected
                              ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/40"
                              : "bg-white/5 text-slate-500 border border-white/8"
                          }`}>
                            {isSelected ? <i className="fa-solid fa-check text-xs" /> : letter}
                          </div>
                          <span className={`text-[14px] leading-snug transition-colors ${
                            isSelected ? "text-white font-semibold" : "text-slate-300"
                          }`}>
                            {rep.texte}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ═══ PHASE RÉSULTAT ══════════════════════════ */}
              {phase === "resultat" && resultat && (
                <motion.div key="resultat"
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="p-6 flex flex-col items-center text-center"
                >
                  <div className="mb-6">
                    <ScoreRing score={resultat.score} reussi={resultat.reussi} />
                  </div>

                  {resultat.reussi ? (
                    <>
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ delay: 0.6, type: "spring", stiffness: 250 }}
                        className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-4">
                        <i className="fa-solid fa-trophy text-emerald-400 text-2xl" />
                      </motion.div>
                      <h3 className="text-2xl font-extrabold text-white mb-2">Félicitations !</h3>
                      <p className="text-slate-400 text-sm max-w-sm mb-1">
                        Vous avez validé ce module avec <span className="text-emerald-400 font-bold">{resultat.score}%</span>.
                      </p>
                      <p className="text-slate-500 text-xs mb-6">
                        {resultat.earned_points}/{resultat.total_points} points obtenus
                      </p>
                      {resultat.certificat && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                          className="w-full max-w-sm bg-gradient-to-r from-amber-500/15 to-orange-500/10 border border-amber-500/30 rounded-2xl p-4 mb-6 text-center">
                          <i className="fa-solid fa-certificate text-amber-400 text-2xl mb-2 block" />
                          <p className="text-amber-300 font-bold text-sm">Certificat débloqué !</p>
                          <p className="text-amber-400/70 text-xs mt-1">Disponible dans votre espace Certificats</p>
                        </motion.div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center mb-4">
                        <i className="fa-solid fa-rotate text-amber-400 text-2xl" />
                      </div>
                      <h3 className="text-2xl font-extrabold text-white mb-2">Presque !</h3>
                      <p className="text-slate-400 text-sm max-w-sm mb-1">
                        Vous avez obtenu <span className="text-amber-400 font-bold">{resultat.score}%</span>. Il faut <span className="text-white font-bold">{resultat.seuil}%</span> pour valider.
                      </p>
                      <p className="text-slate-500 text-xs mb-6">
                        {resultat.earned_points}/{resultat.total_points} points — Révisez les leçons du module et réessayez !
                      </p>
                    </>
                  )}

                  {/* Answers review */}
                  <div className="w-full max-w-sm space-y-2 mb-6 text-left">
                    {resultat.details?.map((d, i) => (
                      <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs ${
                        d.correct ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-red-500/10 border border-red-500/20"
                      }`}>
                        <i className={`fa-solid ${d.correct ? "fa-circle-check text-emerald-400" : "fa-circle-xmark text-red-400"} text-sm flex-shrink-0`} />
                        <span className={d.correct ? "text-emerald-300" : "text-red-300"}>
                          Question {i + 1} — {d.correct ? "Correct ✓" : "Incorrect ✗"}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* ── Footer ──────────────────────────────────────── */}
          <div className="flex-shrink-0 px-6 py-4 border-t border-white/5 bg-[#0a0f1e]/50">
            {phase === "quiz" ? (
              <div className="flex items-center justify-between gap-3">
                <button onClick={precedent} disabled={questionIdx === 0}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm font-semibold hover:bg-white/5 hover:text-slate-200 disabled:opacity-25 disabled:cursor-not-allowed transition-all">
                  <i className="fa-solid fa-arrow-left text-xs" />
                  <span className="hidden sm:block">Précédent</span>
                </button>

                {lastQ ? (
                  <motion.button onClick={soumettre} disabled={submitting || !allAnswered}
                    whileHover={!submitting && allAnswered ? { scale: 1.03 } : {}}
                    whileTap={!submitting && allAnswered ? { scale: 0.97 } : {}}
                    className="flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-sm bg-emerald-500 text-white hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/25 transition-all">
                    {submitting
                      ? <><i className="fa-solid fa-spinner fa-spin" /> Correction…</>
                      : <><i className="fa-solid fa-flag-checkered" /> Soumettre le quiz</>
                    }
                  </motion.button>
                ) : (
                  <motion.button onClick={suivant} disabled={selected === undefined}
                    whileHover={selected !== undefined ? { scale: 1.03 } : {}}
                    whileTap={selected !== undefined ? { scale: 0.97 } : {}}
                    className="flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-sm bg-[#2563EB] text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#2563EB]/25 transition-all">
                    Question suivante <i className="fa-solid fa-arrow-right text-xs" />
                  </motion.button>
                )}

                <div className="text-[11px] text-slate-600 flex-shrink-0">
                  {Object.keys(selections).length}/{total} répondues
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                {!resultat?.reussi && (
                  <button onClick={recommencer}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-amber-500/40 text-amber-400 text-sm font-semibold hover:bg-amber-500/10 transition-all">
                    <i className="fa-solid fa-rotate text-xs" /> Réessayer
                  </button>
                )}
                <motion.button
                  onClick={() => { resultat?.reussi ? onSuccess(resultat) : onClose(); }}
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white shadow-lg transition-all ${
                    resultat?.reussi
                      ? "bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/25"
                      : "bg-[#2563EB] hover:bg-blue-500 shadow-[#2563EB]/25"
                  }`}>
                  {resultat?.reussi
                    ? <><i className="fa-solid fa-arrow-right" /> Continuer le cours</>
                    : <><i className="fa-solid fa-xmark" /> Fermer</>
                  }
                </motion.button>
              </div>
            )}
          </div>

        </div>
      </motion.div>
    </>
  );
}
