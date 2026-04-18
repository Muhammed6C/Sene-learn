import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Formations",  href: "#formations" },
  { label: "Universités", href: "#universites" },
  { label: "Catégories",  href: "#categories" },
  { label: "À propos",    href: "#apropos" },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-glass border-b border-white/40 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-graduation-cap text-white text-base"></i>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-brand-night">
              Sene<span className="text-gradient">Learn</span>
            </span>
          </Link>

          {/* ── Nav links (desktop) ── */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-brand-blue rounded-xl hover:bg-brand-sky/30 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <AnimatePresence>
              {searchOpen ? (
                <motion.div
                  key="search-bar"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 border border-brand-blue/20 shadow-sm">
                    <i className="fa-solid fa-magnifying-glass text-brand-blue text-sm"></i>
                    <input
                      autoFocus
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      placeholder="Chercher une formation…"
                      className="flex-1 text-sm bg-transparent outline-none text-brand-night placeholder-slate-400"
                    />
                    <button onClick={() => { setSearchOpen(false); setSearchValue(""); }}>
                      <i className="fa-solid fa-xmark text-slate-400 hover:text-brand-blue text-sm transition-colors"></i>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  key="search-btn"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSearchOpen(true)}
                  className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-brand-sky/40 text-slate-500 hover:text-brand-blue transition-all duration-200"
                >
                  <i className="fa-solid fa-magnifying-glass text-base"></i>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Se connecter */}
            <Link to="/connexion">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-brand-blue border border-brand-blue/25 rounded-xl hover:bg-brand-sky/30 transition-all duration-200 cursor-pointer"
              >
                <i className="fa-solid fa-right-to-bracket"></i>
                Connexion
              </motion.span>
            </Link>

            {/* S'inscrire */}
            <Link to="/inscription">
              <motion.span
                whileHover={{ scale: 1.03, boxShadow: "0 6px 24px rgba(37,99,235,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-brand-blue to-blue-700 rounded-xl shadow-md transition-all duration-200 cursor-pointer"
              >
                <i className="fa-solid fa-user-plus"></i>
                S'inscrire
              </motion.span>
            </Link>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-brand-sky/40 text-slate-500 transition-colors"
            >
              <i className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"} text-base`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden glass border-t border-white/30"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 hover:text-brand-blue hover:bg-brand-sky/30 rounded-xl transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <Link
                  to="/connexion"
                  onClick={() => setMobileOpen(false)}
                  className="flex justify-center items-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand-blue border border-brand-blue/25 rounded-xl hover:bg-brand-sky/30 transition-all"
                >
                  <i className="fa-solid fa-right-to-bracket"></i> Connexion
                </Link>
                <Link
                  to="/inscription"
                  onClick={() => setMobileOpen(false)}
                  className="flex justify-center items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-blue to-blue-700 rounded-xl shadow-md"
                >
                  <i className="fa-solid fa-user-plus"></i> S'inscrire
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
