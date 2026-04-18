import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-blue via-blue-700 to-indigo-800 p-12 text-center shadow-2xl"
        >
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[200px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold mb-5">
              <i className="fa-solid fa-rocket text-yellow-300"></i>
              Commencez gratuitement aujourd'hui
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
              Votre avenir commence
              <br />
              <span className="text-yellow-300">maintenant.</span>
            </h2>

            <p className="text-blue-100 text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Rejoignez plus de 12 000 apprenants qui font confiance à SeneLearn pour
              développer leurs compétences et décrocher leurs certifications.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="/inscription"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(255,255,255,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-brand-blue font-bold text-sm shadow-xl transition-all duration-200"
              >
                <i className="fa-solid fa-user-plus"></i>
                Créer un compte gratuit
              </motion.a>
              <motion.a
                href="#formations"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-all duration-200"
              >
                <i className="fa-solid fa-search"></i>
                Explorer les formations
              </motion.a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-blue-100 text-xs">
              {[
                "fa-solid fa-check",
                "fa-solid fa-check",
                "fa-solid fa-check",
              ].map((_, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <i className="fa-solid fa-circle-check text-green-400 text-sm"></i>
                  {["Aucune carte requise", "Accès immédiat", "Support 7j/7"][i]}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
