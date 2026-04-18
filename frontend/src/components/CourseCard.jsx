import React from "react";
import { motion } from "framer-motion";

const STAR_COLORS = ["text-yellow-400", "text-yellow-400", "text-yellow-400", "text-yellow-400", "text-slate-300"];

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <i
          key={s}
          className={`fa-solid fa-star text-xs ${s <= Math.round(rating) ? "text-yellow-400" : "text-slate-200"}`}
        />
      ))}
    </div>
  );
}

export default function CourseCard({ course }) {
  const {
    title,
    university,
    universityLogo,
    instructor,
    category,
    image,
    rating,
    reviewCount,
    price,
    originalPrice,
    duration,
    level,
    certified,
    tag,
  } = course;

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(37,99,235,0.13)" }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100/80 flex flex-col group cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.style.background =
              "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)";
          }}
        />

        {/* Overlay badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-night/40 to-transparent" />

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
          <div className="w-7 h-7 rounded-lg bg-brand-sky/50 flex items-center justify-center overflow-hidden border border-brand-blue/10">
            {universityLogo ? (
              <img src={universityLogo} alt={university} className="w-5 h-5 object-contain" />
            ) : (
              <i className="fa-solid fa-university text-brand-blue text-xs"></i>
            )}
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
          <span className="text-xs font-bold text-amber-500">{rating.toFixed(1)}</span>
          <span className="text-xs text-slate-400">({reviewCount.toLocaleString("fr-FR")} avis)</span>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
          <span>
            <i className="fa-regular fa-clock mr-1"></i>
            {duration}
          </span>
          <span>
            <i className="fa-solid fa-signal mr-1"></i>
            {level}
          </span>
        </div>

        {/* Price + CTA */}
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
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-blue to-blue-700 text-white text-xs font-semibold shadow-md hover:shadow-glow transition-all duration-200"
          >
            <i className="fa-solid fa-cart-plus"></i>
            S'inscrire
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
