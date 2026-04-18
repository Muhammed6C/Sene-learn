import React from "react";
import { motion } from "framer-motion";

const UNIVERSITIES = [
  { id: 1, name: "UCAD",  fullName: "Université Cheikh Anta Diop",   city: "Dakar",         formations: 142, emoji: "🎓", color: "from-blue-500 to-brand-blue"      },
  { id: 2, name: "UGB",   fullName: "Université Gaston Berger",       city: "Saint-Louis",   formations: 86,  emoji: "📚", color: "from-emerald-500 to-teal-600"     },
  { id: 3, name: "UZK",   fullName: "Université de Ziguinchor",       city: "Ziguinchor",    formations: 54,  emoji: "🌿", color: "from-violet-500 to-purple-600"    },
  { id: 4, name: "UT",    fullName: "Université de Thiès",            city: "Thiès",         formations: 67,  emoji: "⚙️", color: "from-amber-500 to-orange-600"     },
  { id: 5, name: "FMPOS", fullName: "Faculté de Médecine",            city: "Dakar",         formations: 38,  emoji: "🩺", color: "from-rose-500 to-pink-600"        },
  { id: 6, name: "ESP",   fullName: "École Supérieure Polytechnique", city: "Dakar",         formations: 45,  emoji: "🔬", color: "from-cyan-500 to-blue-600"        },
];

export default function UniversitiesSection() {
  return (
    <section id="universites" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-sky/20 to-brand-surface pointer-events-none" />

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
            <i className="fa-solid fa-university"></i>
            Partenaires académiques
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-night mb-4">
            Des universités de <span className="text-gradient">référence</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Chaque formation est validée et certifiée par l'université partenaire,
            garantissant une qualité académique irréprochable.
          </p>
        </motion.div>

        {/* University cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {UNIVERSITIES.map((u, i) => (
            <motion.div
              key={u.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              className="glass rounded-3xl p-6 border border-white/60 shadow-card hover:shadow-glow transition-all duration-300 cursor-pointer group"
            >
              {/* Icon + badge */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${u.color} flex items-center justify-center text-2xl shadow-lg`}
                >
                  {u.emoji}
                </div>
                <span className="px-3 py-1 rounded-xl bg-brand-sky/50 text-brand-blue text-xs font-bold">
                  {u.name}
                </span>
              </div>

              <h3 className="text-base font-bold text-brand-night mb-1 group-hover:text-brand-blue transition-colors">
                {u.fullName}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4">
                <i className="fa-solid fa-location-dot text-brand-blue"></i>
                {u.city}, Sénégal
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <i className="fa-solid fa-book-open text-brand-blue"></i>
                  <span className="font-semibold text-brand-night">{u.formations}</span>
                  formations disponibles
                </div>
                <motion.div
                  whileHover={{ x: 3 }}
                  className="w-8 h-8 rounded-xl bg-brand-blue/8 group-hover:bg-brand-blue flex items-center justify-center transition-colors duration-200"
                >
                  <i className="fa-solid fa-arrow-right text-brand-blue group-hover:text-white text-xs transition-colors"></i>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
