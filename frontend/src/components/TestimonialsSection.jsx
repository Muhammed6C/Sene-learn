import React from "react";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Aminata Diallo",
    role: "Développeuse Fullstack",
    university: "UCAD · L3 Informatique",
    avatar: "🧑🏾‍💼",
    rating: 5,
    text: "SeneLearn a complètement transformé ma façon d'apprendre. J'ai décroché mon certificat en IA en 3 mois, et grâce à ça, j'ai eu un stage dans une startup à Dakar. La qualité des cours est vraiment au niveau de Coursera.",
    formation: "Intelligence Artificielle",
  },
  {
    id: 2,
    name: "Ousmane Mbaye",
    role: "Responsable Financier",
    university: "UGB · Master Finance",
    avatar: "👨🏿‍💼",
    rating: 5,
    text: "La progression par modules et les quiz obligatoires m'ont forcé à vraiment maîtriser chaque concept avant d'avancer. Excellent système pédagogique. Les professeurs sont des experts reconnus.",
    formation: "Finance Islamique",
  },
  {
    id: 3,
    name: "Rokhaya Faye",
    role: "Médecin de Santé Publique",
    university: "FMPOS · Doctorat",
    avatar: "👩🏾‍⚕️",
    rating: 5,
    text: "Le certificat émis par la Faculté de Médecine est reconnu par mon employeur. La flexibilité du programme m'a permis de suivre les cours entre mes gardes. Vraiment impressionnant.",
    formation: "Santé Publique",
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <i key={i} className="fa-solid fa-star text-yellow-400 text-xs" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-sky/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-blue/8 border border-brand-blue/15 text-brand-blue text-xs font-semibold mb-4">
            <i className="fa-solid fa-heart"></i>
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-night mb-4">
            Ce que disent nos <span className="text-gradient">apprenants</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-3xl p-7 border border-white/60 shadow-card hover:shadow-glow transition-all duration-300 flex flex-col"
            >
              {/* Quote icon */}
              <div className="w-8 h-8 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-4">
                <i className="fa-solid fa-quote-left text-brand-blue text-sm"></i>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">"{t.text}"</p>

              {/* Formation tag */}
              <div className="flex items-center gap-1.5 mb-5">
                <span className="px-3 py-1 rounded-lg bg-brand-sky/50 text-brand-blue text-xs font-semibold">
                  <i className="fa-solid fa-book-open mr-1"></i>
                  {t.formation}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-xl shadow-sm">
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-brand-night">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                  <div className="text-xs text-brand-blue font-medium">{t.university}</div>
                </div>
                <Stars count={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
