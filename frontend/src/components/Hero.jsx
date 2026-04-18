import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const STATS = [
  { icon: "fa-solid fa-users",           value: 12400, suffix: "+", label: "Étudiants actifs"  },
  { icon: "fa-solid fa-book-open",        value: 340,   suffix: "+", label: "Formations"        },
  { icon: "fa-solid fa-university",       value: 8,     suffix: "",  label: "Universités"       },
  { icon: "fa-solid fa-certificate",      value: 5800,  suffix: "+", label: "Certifiés"         },
];

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 32 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Hero() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="relative min-h-screen bg-gradient-hero flex flex-col justify-center overflow-hidden pt-20">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-32 w-[520px] h-[520px] bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[380px] h-[380px] bg-brand-sky/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-blue-300/20 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center min-h-[80vh]">

          {/* ── Left: Copy ── */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-6">
              <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-blue/20 text-xs font-semibold text-brand-blue shadow-sm">
                <i className="fa-solid fa-bolt text-yellow-400"></i>
                Plateforme officielle des universités sénégalaises
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight text-brand-night mb-5"
            >
              Apprenez des{" "}
              <span className="text-gradient relative">
                meilleurs
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 6C50 1 150 1 199 6"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              professeurs du Sénégal
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              {...fadeUp(0.3)}
              className="text-lg text-slate-500 leading-relaxed mb-8 max-w-lg"
            >
              Des formations certifiantes en ligne proposées par l'UCAD, l'UGB, l'UZK et
              d'autres grandes universités. Progressez à votre rythme et obtenez votre
              certificat officiel.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3 mb-10">
              <motion.a
                href="#formations"
                whileHover={{ scale: 1.04, boxShadow: "0 8px 32px rgba(37,99,235,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-blue to-blue-700 text-white font-semibold text-sm shadow-lg transition-all duration-200"
              >
                <i className="fa-solid fa-rocket"></i>
                Commencer maintenant
              </motion.a>
              <motion.a
                href="#demo"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl glass border border-brand-blue/20 text-brand-blue font-semibold text-sm hover:bg-brand-sky/20 transition-all duration-200"
              >
                <i className="fa-solid fa-play-circle"></i>
                Voir la démo
              </motion.a>
            </motion.div>

            {/* Trust bar */}
            <motion.div {...fadeUp(0.5)} className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["🧑🏾‍🎓", "👩🏾‍💻", "👨🏿‍🏫", "👩🏽‍🔬"].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full glass border-2 border-white flex items-center justify-center text-base shadow-sm"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-500">
                <span className="font-bold text-brand-night">+12 400</span> étudiants nous font confiance
              </div>
            </motion.div>
          </div>

          {/* ── Right: Visual card ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative hidden lg:flex justify-center"
          >
            {/* Main card */}
            <div className="relative w-full max-w-md">
              {/* Floating illustration area */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/60"
                style={{
                  background: "linear-gradient(135deg, #2563EB 0%, #1E40AF 60%, #7C3AED 100%)",
                  minHeight: 380,
                }}
              >
                {/* Mock screen */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-white/80 text-xs font-mono mb-4">
                    senelearn.sn / formations
                  </div>
                  {/* Course preview */}
                  <div className="space-y-3">
                    {[
                      { title: "Intelligence Artificielle", progress: 72, color: "from-cyan-400 to-blue-400" },
                      { title: "Management de Projet",      progress: 45, color: "from-purple-400 to-pink-400" },
                      { title: "Santé Publique",            progress: 90, color: "from-green-400 to-emerald-400" },
                    ].map((course) => (
                      <div key={course.title} className="bg-white/10 backdrop-blur rounded-xl p-3.5">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-white text-xs font-semibold">{course.title}</span>
                          <span className="text-white/60 text-xs">{course.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-white/20 rounded-full">
                          <div
                            className={`h-1.5 bg-gradient-to-r ${course.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Student emoji area */}
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                      🧑🏾‍🎓
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Aminata Diallo</div>
                      <div className="text-white/60 text-xs">UCAD — Informatique L3</div>
                    </div>
                    <div className="ml-auto bg-green-400/20 border border-green-400/40 px-2 py-1 rounded-lg">
                      <span className="text-green-300 text-xs font-semibold">
                        <i className="fa-solid fa-circle text-xs mr-1"></i>En ligne
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="absolute -top-5 -right-5 glass border border-white/60 rounded-2xl px-4 py-2.5 shadow-glass"
              >
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-certificate text-brand-blue"></i>
                  <span className="text-xs font-bold text-brand-night">Certifiant</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.4 }}
                className="absolute -bottom-4 -left-6 glass border border-white/60 rounded-2xl px-4 py-2.5 shadow-glass"
              >
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-star text-yellow-400"></i>
                  <div>
                    <div className="text-xs font-bold text-brand-night">4.9 / 5</div>
                    <div className="text-[10px] text-slate-400">2 840 avis</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats band ── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 lg:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4 pb-16"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-5 flex flex-col items-center text-center shadow-card border border-white/50 hover:shadow-glow transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-3">
                <i className={`${stat.icon} text-brand-blue`}></i>
              </div>
              <div className="text-2xl font-extrabold text-brand-night">
                {inView ? (
                  <CountUp end={stat.value} duration={2} separator=" " suffix={stat.suffix} />
                ) : (
                  "0"
                )}
              </div>
              <div className="text-xs text-slate-500 mt-0.5 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
