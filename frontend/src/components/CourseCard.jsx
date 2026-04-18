import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <i key={s}
          className={`fa-solid fa-star text-xs ${s <= Math.round(rating) ? "text-yellow-400" : "text-slate-200"}`} />
      ))}
    </div>
  );
}

function getUserFromStorage() {
  try {
    return JSON.parse(localStorage.getItem("senelearn_user") || "null");
  } catch {
    return null;
  }
}

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled,  setEnrolled]  = useState(false);

  const {
    id, title, university, instructor, category,
    image, rating, reviewCount, price, originalPrice,
    duration, level, certified, tag,
  } = course;

  const handleInscrire = async () => {
    const token = localStorage.getItem("senelearn_token");
    const user  = getUserFromStorage();

    // ── Pas connecté → sauvegarder et rediriger vers /connexion ──
    if (!token || !user) {
      sessionStorage.setItem("pending_formation_id",    String(id));
      sessionStorage.setItem("pending_formation_titre", title);
      toast("Connectez-vous pour vous inscrire à cette formation", {
        icon: "🔐",
        duration: 3000,
      });
      navigate("/connexion", { state: { redirect: "inscription_formation" } });
      return;
    }

    // ── Connecté mais pas étudiant ──
    if (user.role !== "etudiant") {
      toast.error("Seuls les étudiants peuvent s'inscrire à une formation.");
      return;
    }

    // ── Étudiant connecté → appel API ──
    setEnrolling(true);
    try {
      const res = await fetch(`${API}/api/etudiant/inscrire`, {
        method:  "POST",
        headers: {
          "Content-Type":  "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ formation_id: id }),
      });
      const data = await res.json();

      if (data.success) {
        setEnrolled(true);
        toast.success(`Inscription à "${title}" réussie !`);
      } else if (data.message?.toLowerCase().includes("déjà")) {
        setEnrolled(true);
        toast("Vous êtes déjà inscrit à cette formation.", { icon: "ℹ️" });
      } else {
        toast.error(data.message || "Erreur lors de l'inscription.");
      }
    } catch {
      toast.error("Impossible de contacter le serveur.");
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(37,99,235,0.13)" }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100/80 flex flex-col group cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700">
        <img
          src={image} alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => {
            e.target.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-night/40 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {tag && (
            <span className="px-2.5 py-1 rounded-lg bg-brand-blue text-white text-[10px] font-bold shadow">
              {tag}
            </span>
          )}
          {certified && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold shadow">
              <i className="fa-solid fa-certificate text-[9px]"></i>
              Certifiant
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 rounded-lg glass text-brand-night text-[10px] font-semibold border border-white/40">
            <i className="fa-solid fa-tag mr-1 text-brand-blue"></i>
            {category}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* University */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-brand-sky/50 flex items-center justify-center border border-brand-blue/10">
            <i className="fa-solid fa-university text-brand-blue text-xs"></i>
          </div>
          <span className="text-xs font-semibold text-brand-blue">{university}</span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-brand-night leading-snug mb-1.5 line-clamp-2 group-hover:text-brand-blue transition-colors">
          {title}
        </h3>

        {/* Instructor */}
        <p className="text-xs text-slate-400 mb-3">
          <i className="fa-solid fa-chalkboard-teacher mr-1"></i>
          {instructor}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <Stars rating={rating} />
          <span className="text-xs font-bold text-amber-500">{rating?.toFixed(1)}</span>
          <span className="text-xs text-slate-400">({reviewCount?.toLocaleString("fr-FR")} avis)</span>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
          <span><i className="fa-regular fa-clock mr-1"></i>{duration}</span>
          <span><i className="fa-solid fa-signal mr-1"></i>{level}</span>
        </div>

        {/* Prix + CTA */}
        <div className="mt-auto flex items-center justify-between">
          <div>
            {price === 0 ? (
              <span className="text-base font-extrabold text-emerald-600">Gratuit</span>
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-extrabold text-brand-night">
                  {price.toLocaleString("fr-FR")} FCFA
                </span>
                {originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {originalPrice.toLocaleString("fr-FR")}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Bouton S'inscrire */}
          <motion.button
            whileHover={{ scale: enrolled ? 1 : 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleInscrire}
            disabled={enrolling || enrolled}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shadow-md transition-all duration-200
              ${enrolled
                ? "bg-emerald-500 text-white cursor-default"
                : "bg-gradient-to-r from-brand-blue to-blue-700 text-white hover:shadow-glow"
              } disabled:opacity-80 disabled:cursor-not-allowed`}
          >
            {enrolling ? (
              <>
                <i className="fa-solid fa-spinner fa-spin text-xs"></i>
                Inscription…
              </>
            ) : enrolled ? (
              <>
                <i className="fa-solid fa-circle-check text-xs"></i>
                Inscrit
              </>
            ) : (
              <>
                <i className="fa-solid fa-cart-plus text-xs"></i>
                S'inscrire
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
