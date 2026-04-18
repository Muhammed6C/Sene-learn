import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

function InputField({ icon, label, type = "text", value, onChange, error, placeholder, children }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</label>
      <div
        className={`relative flex items-center rounded-2xl border transition-all duration-200 ${
          error
            ? "border-red-400 bg-red-50/60"
            : focused
            ? "border-brand-blue bg-white shadow-glow"
            : "border-slate-200 bg-white/70"
        }`}
      >
        <div className={`pl-4 transition-colors duration-200 ${focused ? "text-brand-blue" : "text-slate-400"}`}>
          <i className={`${icon} text-sm`}></i>
        </div>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 px-3 py-3.5 bg-transparent text-sm text-brand-night placeholder-slate-400 outline-none"
        />
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-red-500 flex items-center gap-1"
          >
            <i className="fa-solid fa-circle-exclamation"></i>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { connecter, loading } = useAuth();

  const [form, setForm]     = useState({ email: "", mot_de_passe: "" });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.email)                                 e.email = "L'email est requis.";
    else if (!/\S+@\S+\.\S+/.test(form.email))      e.email = "Email invalide.";
    if (!form.mot_de_passe)                          e.mot_de_passe = "Le mot de passe est requis.";
    else if (form.mot_de_passe.length < 8)           e.mot_de_passe = "Minimum 8 caractères.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const res = await connecter(form.email, form.mot_de_passe);
    if (!res.success) return;

    // ── Étudiant : vérifier inscription en attente ──
    if (res.role === "etudiant") {
      const pendingId    = sessionStorage.getItem("pending_formation_id");
      const pendingTitre = sessionStorage.getItem("pending_formation_titre");

      if (pendingId) {
        sessionStorage.removeItem("pending_formation_id");
        sessionStorage.removeItem("pending_formation_titre");

        try {
          const token = localStorage.getItem("senelearn_token");
          const r = await fetch(`${API}/api/etudiant/inscrire`, {
            method:  "POST",
            headers: {
              "Content-Type":  "application/json",
              "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({ formation_id: parseInt(pendingId, 10) }),
          });
          const data = await r.json();
          if (data.success) {
            toast.success(`Inscription à "${pendingTitre || "la formation"}" réussie !`);
          } else if (data.message?.toLowerCase().includes("déjà")) {
            toast("Vous étiez déjà inscrit à cette formation.", { icon: "ℹ️" });
          } else {
            toast.error(data.message || "Inscription échouée, réessayez depuis le catalogue.");
          }
        } catch {
          toast.error("Connexion réussie, mais l'inscription a échoué. Réessayez.");
        }
      }
      navigate("/dashboard");
    } else if (res.role === "admin_general") {
      navigate("/admin");
    } else {
      navigate("/formateur");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 relative overflow-hidden">
      {/* Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-sky/50 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center shadow-lg">
              <i className="fa-solid fa-graduation-cap text-white text-base"></i>
            </div>
            <span className="text-2xl font-extrabold text-brand-night">
              Sene<span className="text-gradient">Learn</span>
            </span>
          </Link>
          <h1 className="text-2xl font-extrabold text-brand-night mb-1">Bon retour !</h1>
          <p className="text-slate-500 text-sm">Connectez-vous pour reprendre votre formation</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass rounded-3xl p-8 shadow-2xl border border-white/60"
        >
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            <InputField
              icon="fa-solid fa-envelope"
              label="Adresse email"
              type="email"
              value={form.email}
              onChange={set("email")}
              error={errors.email}
              placeholder="vous@example.sn"
            />

            <InputField
              icon="fa-solid fa-lock"
              label="Mot de passe"
              type={showPwd ? "text" : "password"}
              value={form.mot_de_passe}
              onChange={set("mot_de_passe")}
              error={errors.mot_de_passe}
              placeholder="••••••••"
            >
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="pr-4 text-slate-400 hover:text-brand-blue transition-colors"
              >
                <i className={`fa-solid ${showPwd ? "fa-eye-slash" : "fa-eye"} text-sm`}></i>
              </button>
            </InputField>

            {/* Mot de passe oublié */}
            <div className="text-right">
              <a href="#" className="text-xs text-brand-blue hover:underline font-medium">
                Mot de passe oublié ?
              </a>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 8px 32px rgba(37,99,235,0.35)" }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-blue to-blue-700 text-white font-bold text-sm shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin"></i>
                  Connexion en cours…
                </>
              ) : (
                <>
                  <i className="fa-solid fa-right-to-bracket"></i>
                  Se connecter
                </>
              )}
            </motion.button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-xs text-slate-400">ou</span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            {/* Social login (UI only) */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "fa-brands fa-google",    label: "Google"   },
                { icon: "fa-brands fa-microsoft",  label: "Microsoft" },
              ].map((s) => (
                <motion.button
                  key={s.label}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-white/70 text-sm font-medium text-slate-600 hover:border-brand-blue/30 hover:text-brand-blue transition-all duration-200"
                >
                  <i className={`${s.icon} text-base`}></i>
                  {s.label}
                </motion.button>
              ))}
            </div>
          </form>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-slate-500 mt-6"
        >
          Pas encore de compte ?{" "}
          <Link to="/inscription" className="font-bold text-brand-blue hover:underline">
            S'inscrire gratuitement
          </Link>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-4"
        >
          <Link to="/" className="text-xs text-slate-400 hover:text-brand-blue transition-colors">
            <i className="fa-solid fa-arrow-left mr-1"></i>
            Retour à l'accueil
          </Link>
        </motion.p>
      </div>
    </div>
  );
}
