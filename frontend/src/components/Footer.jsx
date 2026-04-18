import React from "react";
import { motion } from "framer-motion";

const LINKS = {
  "Plateforme": [
    { icon: "fa-solid fa-book-open",    label: "Toutes les formations" },
    { icon: "fa-solid fa-certificate",  label: "Certifications"       },
    { icon: "fa-solid fa-university",   label: "Nos universités"      },
    { icon: "fa-solid fa-tag",          label: "Tarifs"               },
    { icon: "fa-solid fa-gift",         label: "Offres spéciales"     },
  ],
  "Apprenants": [
    { icon: "fa-solid fa-user",         label: "Mon espace"           },
    { icon: "fa-solid fa-trophy",       label: "Mes certificats"      },
    { icon: "fa-solid fa-chart-line",   label: "Ma progression"       },
    { icon: "fa-solid fa-comments",     label: "Forum communauté"     },
    { icon: "fa-solid fa-headset",      label: "Support"              },
  ],
  "Institutions": [
    { icon: "fa-solid fa-handshake",    label: "Devenir partenaire"   },
    { icon: "fa-solid fa-chalkboard",   label: "Espace formateur"     },
    { icon: "fa-solid fa-building",     label: "Admin université"     },
    { icon: "fa-solid fa-file-contract",label: "Conditions"           },
    { icon: "fa-solid fa-shield",       label: "Vie privée"           },
  ],
};

const SOCIALS = [
  { icon: "fa-brands fa-facebook-f",  href: "#", color: "hover:bg-blue-600"   },
  { icon: "fa-brands fa-twitter",     href: "#", color: "hover:bg-sky-500"    },
  { icon: "fa-brands fa-linkedin-in", href: "#", color: "hover:bg-blue-700"   },
  { icon: "fa-brands fa-youtube",     href: "#", color: "hover:bg-red-600"    },
  { icon: "fa-brands fa-instagram",   href: "#", color: "hover:bg-pink-600"   },
];

export default function Footer() {
  return (
    <footer className="bg-brand-night text-white relative overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-blue to-transparent" />

      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* ── Col 1: Brand ── */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center shadow-lg">
                <i className="fa-solid fa-graduation-cap text-white text-base"></i>
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Sene<span className="text-brand-blue">Learn</span>
                <span className="ml-1 text-[10px] font-semibold bg-brand-blue/20 text-brand-blue px-1.5 py-0.5 rounded-md align-middle">
                  ELITE
                </span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              La plateforme de e-learning de référence des universités sénégalaises.
              Apprenez, progressez, certifiez.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.icon}
                  href={s.href}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-9 h-9 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-slate-400 ${s.color} hover:text-white hover:border-transparent transition-all duration-200`}
                >
                  <i className={`${s.icon} text-sm`}></i>
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Cols 2-4: Links ── */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold text-white mb-4 tracking-wide">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href="#"
                      className="flex items-center gap-2 text-sm text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-200 group"
                    >
                      <i className={`${link.icon} text-brand-blue/60 group-hover:text-brand-blue text-xs w-4`}></i>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white mb-1 flex items-center gap-2">
                <i className="fa-solid fa-envelope text-brand-blue"></i>
                Restez informé
              </h4>
              <p className="text-slate-400 text-xs">
                Nouvelles formations, offres spéciales et conseils pédagogiques.
              </p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="votre@email.sn"
                className="flex-1 sm:w-56 px-4 py-2.5 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm outline-none focus:border-brand-blue transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2.5 rounded-xl bg-brand-blue text-white text-sm font-semibold hover:bg-blue-600 transition-colors flex-shrink-0"
              >
                <i className="fa-solid fa-paper-plane"></i>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/8">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} SeneLearn Elite. Tous droits réservés.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <i className="fa-solid fa-map-marker-alt text-brand-blue text-xs"></i>
            Dakar, Sénégal · Made with
            <i className="fa-solid fa-heart text-rose-500 mx-0.5"></i>
            pour l'éducation africaine
          </div>
        </div>
      </div>
    </footer>
  );
}
