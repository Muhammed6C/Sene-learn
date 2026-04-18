import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const CATEGORIES = [
  {
    id: 1,
    icon: "fa-solid fa-brain",
    label: "Intelligence Artificielle",
    count: 42,
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    badge: "Tendance",
    size: "md:col-span-2 md:row-span-2",
    description: "Machine Learning, Deep Learning, NLP et Computer Vision",
  },
  {
    id: 2,
    icon: "fa-solid fa-briefcase",
    label: "Management",
    count: 67,
    color: "from-blue-500 to-brand-blue",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-brand-blue",
    badge: "Populaire",
    size: "",
    description: "Leadership, Gestion de projet, Stratégie",
  },
  {
    id: 3,
    icon: "fa-solid fa-heart-pulse",
    label: "Santé Publique",
    count: 38,
    color: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    badge: null,
    size: "",
    description: "Épidémiologie, Nutrition, Médecine communautaire",
  },
  {
    id: 4,
    icon: "fa-solid fa-scale-balanced",
    label: "Droit & Justice",
    count: 29,
    color: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    badge: null,
    size: "",
    description: "Droit des affaires, Contentieux, Arbitrage",
  },
  {
    id: 5,
    icon: "fa-solid fa-chart-line",
    label: "Finance & Économie",
    count: 54,
    color: "from-emerald-500 to-green-600",
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    badge: "Nouveau",
    size: "",
    description: "Comptabilité, Microfinance, Marchés financiers",
  },
  {
    id: 6,
    icon: "fa-solid fa-laptop-code",
    label: "Développement Web",
    count: 89,
    color: "from-cyan-500 to-teal-600",
    bg: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-600",
    badge: "Top",
    size: "md:col-span-2",
    description: "PHP, React, Laravel, Node.js, DevOps",
  },
  {
    id: 7,
    icon: "fa-solid fa-flask",
    label: "Sciences & Recherche",
    count: 22,
    color: "from-indigo-500 to-blue-700",
    bg: "bg-indigo-50",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    badge: null,
    size: "",
    description: "Méthodologie, Publication scientifique",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function BentoGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="categories" className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#C1E8FF_0%,_transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-blue/8 border border-brand-blue/15 text-brand-blue text-xs font-semibold mb-4">
            <i className="fa-solid fa-layer-group"></i>
            Nos domaines
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-night mb-4">
            Explorez toutes nos{" "}
            <span className="text-gradient">catégories</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            Des formations structurées par domaine, dispensées par les meilleurs
            enseignants-chercheurs du Sénégal.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4"
        >
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.id}
              variants={itemVariants}
              whileHover={{ scale: 1.025, y: -4 }}
              className={`${cat.size} ${cat.bg} rounded-3xl p-6 flex flex-col justify-between cursor-pointer border border-white shadow-card hover:shadow-glow transition-all duration-300 group overflow-hidden relative`}
            >
              {/* Gradient overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-8 rounded-3xl transition-opacity duration-300 pointer-events-none`}
              />

              {/* Top row */}
              <div className="flex items-start justify-between relative z-10">
                <div
                  className={`w-11 h-11 rounded-2xl ${cat.iconBg} flex items-center justify-center shadow-sm`}
                >
                  <i className={`${cat.icon} ${cat.iconColor} text-lg`}></i>
                </div>
                {cat.badge && (
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold text-white bg-gradient-to-r ${cat.color} shadow-sm`}
                  >
                    {cat.badge}
                  </span>
                )}
              </div>

              {/* Bottom */}
              <div className="relative z-10">
                <h3 className="font-bold text-brand-night text-base leading-snug mb-1 group-hover:text-brand-blue transition-colors">
                  {cat.label}
                </h3>
                {cat.size.includes("row-span-2") && (
                  <p className="text-xs text-slate-500 mb-2 line-clamp-2">{cat.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    <i className="fa-solid fa-book-open mr-1"></i>
                    {cat.count} formations
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                  >
                    <i className="fa-solid fa-arrow-right text-white text-xs"></i>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
