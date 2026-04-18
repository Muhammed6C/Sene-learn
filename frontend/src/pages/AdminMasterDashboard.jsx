import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";
const BLUE      = "#2563EB";
const DONUT_CLR = ["#2563EB", "#6366f1", "#0ea5e9", "#10b981", "#f59e0b"];

// ════════════════════════════════════════════════════════════════════════════
//  ICÔNES SVG INLINE DÉDIÉES
// ════════════════════════════════════════════════════════════════════════════
const IC = ({ children, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

// Tableau de bord
function IcDashboard({ size }) {
  return <IC size={size}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
  </IC>;
}

// Catalogue cours (livre ouvert)
function IcCourses({ size }) {
  return <IC size={size}>
    <path d="M2 6.5A2.5 2.5 0 014.5 4H20a1 1 0 011 1v14a1 1 0 01-1 1H4.5A2.5 2.5 0 012 17.5v-11z" />
    <path d="M2 17.5A2.5 2.5 0 004.5 20H20" />
    <path d="M7 8h7M7 12h5" />
  </IC>;
}

// Étudiants (groupe de personnes)
function IcStudents({ size }) {
  return <IC size={size}>
    <circle cx="9" cy="7" r="3.5" />
    <path d="M2 21v-1.5A4.5 4.5 0 016.5 15h5A4.5 4.5 0 0116 19.5V21" />
    <circle cx="19" cy="8" r="2.5" />
    <path d="M22 21v-1a3 3 0 00-3-3h-1" />
  </IC>;
}

// Formateurs (tableau + enseignant)
function IcTeachers({ size }) {
  return <IC size={size}>
    <rect x="2" y="3" width="20" height="13" rx="2" />
    <path d="M8 21l4-4 4 4" />
    <path d="M12 17v-4" />
    <path d="M7 8h5M7 11h3" />
    <circle cx="16" cy="8" r="1.5" />
  </IC>;
}

// Paiements (carte bancaire)
function IcPayments({ size }) {
  return <IC size={size}>
    <rect x="1" y="4.5" width="22" height="15" rx="2" />
    <path d="M1 10h22" />
    <path d="M6 15h2M10 15h4" />
  </IC>;
}

// Paramètres (engrenage)
function IcSettings({ size }) {
  return <IC size={size}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </IC>;
}

// Logo
function IcGradCap({ size }) {
  return <IC size={size}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </IC>;
}

// Bell
function IcBell({ size }) {
  return <IC size={size}>
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </IC>;
}

// Search
function IcSearch({ size }) {
  return <IC size={size}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </IC>;
}

// Refresh
function IcRefresh({ size }) {
  return <IC size={size}>
    <path d="M23 4v6h-6" />
    <path d="M1 20v-6h6" />
    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
  </IC>;
}

// Chevron down
function IcChevronDown({ size }) {
  return <IC size={size}>
    <polyline points="6 9 12 15 18 9" />
  </IC>;
}

// X close
function IcX({ size }) {
  return <IC size={size}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </IC>;
}

// Menu hamburger
function IcMenu({ size }) {
  return <IC size={size}>
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </IC>;
}

// Download
function IcDownload({ size }) {
  return <IC size={size}>
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </IC>;
}

// Trend up
function IcTrendUp({ size }) {
  return <IC size={size}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </IC>;
}

// Trophy
function IcTrophy({ size }) {
  return <IC size={size}>
    <path d="M6 9H4a2 2 0 000 4h2" />
    <path d="M18 9h2a2 2 0 010 4h-2" />
    <path d="M6 4h12v10a6 6 0 01-12 0V4z" />
    <path d="M12 20v2M8 22h8" />
  </IC>;
}

// Arrow up right (delta)
function IcArrowUpRight({ size }) {
  return <IC size={size}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </IC>;
}

// Edit (pencil)
function IcEdit({ size }) {
  return <IC size={size}>
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </IC>;
}

// Trash
function IcTrash({ size }) {
  return <IC size={size}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </IC>;
}

// Circle check
function IcCheck({ size }) {
  return <IC size={size}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="9 12 11 14 15 10" />
  </IC>;
}

// Clock
function IcClock({ size }) {
  return <IC size={size}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </IC>;
}

// Ban
function IcBan({ size }) {
  return <IC size={size}>
    <circle cx="12" cy="12" r="10" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
  </IC>;
}

// Alert
function IcAlert({ size }) {
  return <IC size={size}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </IC>;
}

// Book (for empty state)
function IcBook({ size }) {
  return <IC size={size}>
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
  </IC>;
}

// Logout
function IcLogout({ size }) {
  return <IC size={size}>
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </IC>;
}

// Plus
function IcPlus({ size }) {
  return <IC size={size}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </IC>;
}

// ════════════════════════════════════════════════════════════════════════════
//  STRUCTURE DE NAVIGATION
// ════════════════════════════════════════════════════════════════════════════
const NAV_ITEMS = [
  { id: "dashboard",  label: "Tableau de bord",  Icon: IcDashboard  },
  { id: "formations", label: "Catalogue Cours",  Icon: IcCourses    },
  { id: "etudiants",  label: "Étudiants",        Icon: IcStudents   },
  { id: "formateurs", label: "Formateurs",       Icon: IcTeachers   },
  { id: "paiements",  label: "Paiements",        Icon: IcPayments   },
  { id: "parametres", label: "Paramètres",       Icon: IcSettings   },
];

const TAB_LABELS = {
  dashboard:  "Tableau de bord",
  formations: "Catalogue Cours",
  etudiants:  "Étudiants",
  formateurs: "Formateurs",
  paiements:  "Paiements",
  parametres: "Paramètres",
};

const MOCK_NOTIFS = [
  { id: 1, text: "Nouvel étudiant inscrit en Deep Learning", time: "il y a 3 min",  unread: true  },
  { id: 2, text: "Quiz Machine Learning complété avec 92%",  time: "il y a 15 min", unread: true  },
  { id: 3, text: "Certificat généré pour Serigne Ndiaye",    time: "il y a 1h",     unread: false },
  { id: 4, text: "Nouvelle formation publiée : Next.js 14",  time: "hier",          unread: false },
];

// ── Statuts ──────────────────────────────────────────────────────────────────
const STATUS_CFG = {
  en_cours:  { label: "En cours",   bg: "bg-blue-50",    text: "text-blue-700",    Icon: IcClock   },
  termine:   { label: "Terminé",    bg: "bg-emerald-50", text: "text-emerald-700", Icon: IcCheck   },
  abandonne: { label: "Abandonné",  bg: "bg-red-50",     text: "text-red-600",     Icon: IcBan     },
  suspendu:  { label: "Suspendu",   bg: "bg-amber-50",   text: "text-amber-700",   Icon: IcAlert   },
};

const FORMATION_STATUS = {
  publie:    { label: "Publié",    bg: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
  brouillon: { label: "Brouillon", bg: "bg-slate-100 text-slate-500 border border-slate-200"     },
  archive:   { label: "Archivé",   bg: "bg-amber-50 text-amber-700 border border-amber-200"      },
};

// ── Animation ────────────────────────────────────────────────────────────────
const pageVariants = {
  hidden:  { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

// ════════════════════════════════════════════════════════════════════════════
//  UTILITAIRES UI
// ════════════════════════════════════════════════════════════════════════════
function Skeleton({ className = "" }) {
  return <div className={`rounded-xl bg-slate-100 animate-pulse ${className}`} />;
}

function InscriptionBadge({ statut }) {
  const cfg = STATUS_CFG[statut] || STATUS_CFG.en_cours;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
      <cfg.Icon size={11} />
      {cfg.label}
    </span>
  );
}

function FormationBadge({ statut }) {
  const cfg = FORMATION_STATUS[statut] || FORMATION_STATUS.brouillon;
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.bg}`}>
      {cfg.label}
    </span>
  );
}

function CleanTooltip({ active, payload, label, unit = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 shadow-xl rounded-xl px-4 py-3 text-sm">
      <p className="text-xs font-semibold text-slate-400 mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-bold" style={{ color: p.color }}>
          {p.value}{unit}
          <span className="text-slate-400 font-normal ml-1.5">{p.name}</span>
        </p>
      ))}
    </div>
  );
}

function AvatarInitials({ nom, prenom, index = 0 }) {
  const COLORS = ["bg-blue-500", "bg-indigo-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-sky-500"];
  return (
    <div className={`w-8 h-8 text-xs ${COLORS[index % COLORS.length]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
      {(nom?.[0] || "")}{(prenom?.[0] || "")}
    </div>
  );
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return "À l'instant";
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  return new Date(dateStr).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
}

// ════════════════════════════════════════════════════════════════════════════
//  KPI CARD
// ════════════════════════════════════════════════════════════════════════════
function KpiCard({ Icon, iconColor, iconBg, label, value, unit = "", delta, delay = 0 }) {
  return (
    <motion.div
      variants={pageVariants} initial="hidden" animate="visible"
      transition={{ delay }}
      className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${iconBg} transition-transform duration-200 group-hover:scale-105`}>
          <span className={iconColor}><Icon size={18} /></span>
        </div>
        {delta !== undefined && (
          <span className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full
            ${delta >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
            <span className={delta < 0 ? "rotate-90 inline-block" : "inline-block"}>
              <IcArrowUpRight size={11} />
            </span>
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
        <CountUp end={typeof value === "number" ? value : 0} duration={2.2}
          separator=" " decimals={Number.isInteger(value) ? 0 : 1} />
        {unit && <span className="text-sm font-medium text-slate-400 ml-1">{unit}</span>}
      </p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  SIDEBAR
// ════════════════════════════════════════════════════════════════════════════
function Sidebar({ activeTab, onTabChange, open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div key="overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/25 backdrop-blur-sm z-30 lg:hidden"
            onClick={onClose} />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-[240px] bg-white border-r border-slate-200 z-40 flex flex-col select-none
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto`}>

        {/* ── Logo ── */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm"
              style={{ background: "linear-gradient(135deg,#2563EB,#4338ca)" }}>
              <span className="text-white"><IcGradCap size={15} /></span>
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-[15px] tracking-tight leading-none">SeneLearn</span>
              <p className="text-[9px] text-slate-400 leading-none mt-0.5 font-medium uppercase tracking-widest">Admin</p>
            </div>
          </div>
          <button onClick={onClose}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
            <IcX size={16} />
          </button>
        </div>

        {/* ── Nav items ── */}
        <nav className="flex-1 px-3 py-5 overflow-y-auto">
          <p className="px-3 mb-3 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">Navigation</p>

          <div className="space-y-0.5">
            {NAV_ITEMS.map(item => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { onTabChange(item.id); onClose(); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                    ${active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}>
                  {/* Icon container */}
                  <span className={`flex-shrink-0 ${active ? "text-white" : "text-slate-400"}`}>
                    <item.Icon size={17} />
                  </span>

                  {/* Label */}
                  <span className="flex-1 text-left">{item.label}</span>

                  {/* Active dot */}
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* ── User footer ── */}
        <div className="flex-shrink-0 px-4 py-4 border-t border-slate-100">
          {/* Admin profile card */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow">
              AG
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-800 truncate leading-tight">Admin Général</p>
              <p className="text-[10px] text-slate-400 truncate mt-0.5">admin@senelearn.sn</p>
            </div>
            <span className="text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0">
              <IcSettings size={14} />
            </span>
          </div>

          {/* Logout */}
          <button className="w-full mt-2 flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150">
            <IcLogout size={14} />
            Déconnexion
          </button>
        </div>
      </aside>
    </>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  HEADER
// ════════════════════════════════════════════════════════════════════════════
function Header({ onMenuOpen, onRefresh, loading, activeTab }) {
  const [notifOpen,   setNotifOpen]   = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchVal,   setSearchVal]   = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const unreadCount = MOCK_NOTIFS.filter(n => n.unread).length;
  const notifRef   = useRef();
  const profileRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current   && !notifRef.current.contains(e.target))   setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    onRefresh();
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center px-5 gap-4 sticky top-0 z-20 flex-shrink-0">

      {/* Mobile hamburger */}
      <button onClick={onMenuOpen}
        className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
        <IcMenu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="hidden sm:flex items-center gap-2 text-sm">
        <span className="text-slate-400 font-medium">SeneLearn</span>
        <span className="text-slate-200 text-base">/</span>
        <span className="font-semibold text-slate-800">{TAB_LABELS[activeTab]}</span>
      </div>

      {/* Search bar */}
      <div className="flex-1 max-w-xs relative hidden md:block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <IcSearch size={15} />
        </span>
        <input
          value={searchVal}
          onChange={e => setSearchVal(e.target.value)}
          placeholder="Rechercher…"
          className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl
                     text-slate-700 placeholder:text-slate-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                     transition-all" />
      </div>

      <div className="ml-auto flex items-center gap-1.5">

        {/* Refresh */}
        <motion.button
          onClick={handleRefresh}
          whileTap={{ rotate: 180 }}
          transition={{ duration: 0.4 }}
          className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
          <motion.span
            animate={loading || isRefreshing ? { rotate: 360 } : { rotate: 0 }}
            transition={loading || isRefreshing
              ? { repeat: Infinity, duration: 0.8, ease: "linear" }
              : { duration: 0 }}>
            <IcRefresh size={16} />
          </motion.span>
        </motion.button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(v => !v); setProfileOpen(false); }}
            className="relative p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
            <IcBell size={18} />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center text-white text-[8px] font-bold">
                {unreadCount}
              </motion.span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div key="notif"
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-800">Notifications</span>
                  <span className="text-xs text-blue-600 cursor-pointer hover:underline font-medium">Tout lu</span>
                </div>
                {MOCK_NOTIFS.map(n => (
                  <div key={n.id}
                    className={`px-4 py-3 flex gap-3 items-start border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors ${n.unread ? "bg-blue-50/30" : ""}`}>
                    <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.unread ? "bg-blue-500" : "bg-slate-200"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-700 leading-snug">{n.text}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200 mx-1" />

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(v => !v); setNotifOpen(false); }}
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-xs font-bold shadow-sm">
              AG
            </div>
            <span className="text-sm font-semibold text-slate-700 hidden sm:block">Admin</span>
            <motion.span
              animate={{ rotate: profileOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-slate-400">
              <IcChevronDown size={14} />
            </motion.span>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div key="profile"
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-52 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-50">
                <div className="px-4 py-3.5 border-b border-slate-100">
                  <p className="text-sm font-bold text-slate-800">Admin Général</p>
                  <p className="text-xs text-slate-400 mt-0.5">admin@senelearn.sn</p>
                </div>
                <button
                  onClick={() => { onTabChange?.("parametres"); setProfileOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                  <span className="text-slate-400"><IcSettings size={15} /></span>
                  Paramètres
                </button>
                <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                  <IcLogout size={15} />
                  Déconnexion
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  DASHBOARD VIEW
// ════════════════════════════════════════════════════════════════════════════
function DashboardView({ stats, loading }) {
  const kpis = stats?.kpis || {};

  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32" />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Skeleton className="lg:col-span-2 h-72" />
        <Skeleton className="h-72" />
      </div>
      <Skeleton className="h-60" />
      <Skeleton className="h-80" />
    </div>
  );

  return (
    <div className="space-y-6">

      {/* KPI cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard Icon={IcStudents}  iconBg="bg-blue-50"    iconColor="text-blue-600"    label="Total étudiants"    value={kpis.total_etudiants}       delta={12} delay={0}    />
        <KpiCard Icon={IcCourses}   iconBg="bg-indigo-50"  iconColor="text-indigo-600"  label="Formations actives" value={kpis.total_formations}               delay={0.05} />
        <KpiCard Icon={IcTrendUp}   iconBg="bg-emerald-50" iconColor="text-emerald-600" label="Inscrip. ce mois"  value={kpis.inscriptions_ce_mois}  delta={8}  delay={0.10} />
        <KpiCard Icon={IcTrophy}    iconBg="bg-amber-50"   iconColor="text-amber-600"   label="Certificats émis"  value={kpis.total_certifications}           delay={0.15} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Area Chart */}
        <motion.div variants={pageVariants} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Évolution des inscriptions</h3>
              <p className="text-xs text-slate-400 mt-0.5">30 derniers jours</p>
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
              {kpis.total_inscriptions || 0} au total
            </span>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={stats?.inscriptions_30j || []} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={BLUE} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={BLUE} stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#f1f5f9" strokeDasharray="0" vertical={false} />
              <XAxis dataKey="jour" tick={{ fill: "#94a3b8", fontSize: 10 }} tickLine={false} axisLine={false}
                interval={Math.floor((stats?.inscriptions_30j?.length || 30) / 6)} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 10 }} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<CleanTooltip unit=" inscrip." />} />
              <Area type="monotone" dataKey="total" name="Inscriptions" stroke={BLUE} strokeWidth={2.5}
                fill="url(#blueGrad)" dot={false} activeDot={{ r: 4, fill: BLUE, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Donut */}
        <motion.div variants={pageVariants} initial="hidden" animate="visible" transition={{ delay: 0.25 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800">Par Université</h3>
            <p className="text-xs text-slate-400 mt-0.5">Répartition des étudiants</p>
          </div>
          <ResponsiveContainer width="100%" height={155}>
            <PieChart>
              <Pie data={stats?.par_universite || []} dataKey="etudiants" nameKey="Nom_Univ"
                cx="50%" cy="50%" innerRadius={46} outerRadius={70} paddingAngle={3}
                startAngle={90} endAngle={-270}>
                {(stats?.par_universite || []).map((_, i) => (
                  <Cell key={i} fill={DONUT_CLR[i % DONUT_CLR.length]} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CleanTooltip unit=" étud." />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-2">
            {(stats?.par_universite || []).map((u, i) => {
              const total = (stats?.par_universite || []).reduce((s, r) => s + r.etudiants, 0) || 1;
              return (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                    style={{ background: DONUT_CLR[i % DONUT_CLR.length] }} />
                  <span className="text-xs text-slate-600 flex-1 truncate">{u.Nom_Univ}</span>
                  <span className="text-xs font-bold text-slate-700">{u.etudiants}</span>
                  <span className="text-[10px] text-slate-400 w-7 text-right">
                    {Math.round(u.etudiants / total * 100)}%
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bar Chart */}
      <motion.div variants={pageVariants} initial="hidden" animate="visible" transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-slate-800 mb-1">Progression moyenne par formation</h3>
        <p className="text-xs text-slate-400 mb-5">Top 10 formations publiées</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={stats?.top_formations || []} margin={{ top: 4, right: 8, left: -24, bottom: 55 }}
            barCategoryGap="30%">
            <CartesianGrid stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="Libelle" tick={{ fill: "#94a3b8", fontSize: 10 }} tickLine={false} axisLine={false}
              interval={0} angle={-35} textAnchor="end" />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 10 }} tickLine={false} axisLine={false}
              domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <Tooltip content={<CleanTooltip unit="%" />} cursor={{ fill: "#f8fafc" }} />
            <Bar dataKey="progression_moy" name="Progression" fill={BLUE} radius={[5, 5, 0, 0]} maxBarSize={44} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Inscriptions table */}
      <motion.div variants={pageVariants} initial="hidden" animate="visible" transition={{ delay: 0.35 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Dernières inscriptions</h3>
            <p className="text-xs text-slate-400 mt-0.5">{stats?.activite_recente?.length || 0} entrées récentes</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
            <IcDownload size={13} />
            Exporter CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40">
                {["Étudiant", "Formation", "Université", "Date", "Statut", "Progression"].map((h, i) => (
                  <th key={h} className={`px-${i === 0 ? 6 : 4} py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400
                    ${i === 2 ? "hidden md:table-cell" : i === 3 ? "hidden lg:table-cell" : i === 5 ? "hidden xl:table-cell" : ""}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {(stats?.activite_recente || []).map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/70 transition-colors duration-150 cursor-pointer">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <AvatarInitials nom={row.nom} prenom={row.prenom} index={i} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">{row.prenom} {row.nom}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 max-w-[180px]">
                    <p className="text-sm text-slate-700 truncate">{row.formation}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <p className="text-sm text-slate-500 whitespace-nowrap">{row.universite}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <p className="text-sm text-slate-500 whitespace-nowrap">{timeAgo(row.date_inscription)}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <InscriptionBadge statut={row.statut} />
                  </td>
                  <td className="px-4 py-3.5 hidden xl:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full"
                          style={{
                            width: `${row.progression}%`,
                            background: row.progression >= 80 ? "#10b981" : row.progression >= 40 ? "#3b82f6" : "#94a3b8",
                          }} />
                      </div>
                      <span className="text-xs font-medium text-slate-500 w-8">{row.progression}%</span>
                    </div>
                  </td>
                </tr>
              ))}
              {!(stats?.activite_recente?.length) && (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center text-slate-400 text-sm">
                    Aucune inscription récente
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  ADMIN COURSES VIEW — CRUD COMPLET
// ════════════════════════════════════════════════════════════════════════════
function AdminCoursesView() {
  const [courses,    setCourses]    = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);
  const [search,     setSearch]     = useState("");
  const [catFilter,  setCatFilter]  = useState("all");
  const [categories, setCategories] = useState([]);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("senelearn_token");
      const res   = await fetch(`${API}/api/admin/formations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Erreur ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Erreur inconnue");
      setCourses(data.formations);
      const cats = [...new Set(data.formations.map(f => f.categorie).filter(Boolean))];
      setCategories(cats);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCourses(); }, [fetchCourses]);

  const filtered = courses.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = !search
      || c.libelle?.toLowerCase().includes(q)
      || c.formateur?.toLowerCase().includes(q);
    const matchCat = catFilter === "all" || c.categorie === catFilter;
    return matchSearch && matchCat;
  });

  const handleDelete = async (id, libelle) => {
    if (!window.confirm(`Supprimer la formation "${libelle}" ? Cette action est irréversible.`)) return;
    try {
      const token = localStorage.getItem("senelearn_token");
      const res = await fetch(`${API}/api/admin/formations/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erreur lors de la suppression");
      toast.success("Formation supprimée avec succès");
      fetchCourses();
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible"
      className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

      {/* ── Toolbar ── */}
      <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-800">Catalogue des Formations</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {filtered.length} formation{filtered.length !== 1 ? "s" : ""} • {courses.filter(c => c.statut === "publie").length} publiée{courses.filter(c => c.statut === "publie").length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="sm:ml-auto flex items-center gap-2 flex-wrap">

          {/* Barre de recherche */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <IcSearch size={14} />
            </span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Titre, formateur…"
              className="pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl
                         text-slate-700 placeholder:text-slate-400
                         focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                         w-44 transition-all" />
          </div>

          {/* Filtre catégorie */}
          <div className="relative">
            <select
              value={catFilter}
              onChange={e => setCatFilter(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl
                         text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                         transition-all cursor-pointer">
              <option value="all">Toutes catégories</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <IcChevronDown size={12} />
            </span>
          </div>

          {/* Bouton Ajouter */}
          <button
            onClick={() => toast("Formulaire d'ajout de formation à venir")}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700
                       text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-blue-200">
            <IcPlus size={14} />
            Ajouter une formation
          </button>
        </div>
      </div>

      {/* ── Contenu ── */}
      {loading ? (
        <div className="p-6 space-y-3">
          {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-14" />)}
        </div>
      ) : error ? (
        <div className="px-6 py-20 flex flex-col items-center text-center">
          <span className="text-red-300 mb-3"><IcAlert size={36} /></span>
          <p className="text-sm font-semibold text-slate-600 mb-1">Impossible de charger les formations</p>
          <p className="text-xs text-slate-400 mb-4">{error}</p>
          <button onClick={fetchCourses}
            className="text-sm text-blue-600 font-medium hover:underline">
            Réessayer
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400 w-[35%]">
                  Titre
                </th>
                <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400 hidden md:table-cell">
                  Formateur
                </th>
                <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400 hidden lg:table-cell">
                  Catégorie
                </th>
                <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Prix
                </th>
                <th className="px-4 py-3 text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 hidden sm:table-cell">
                  Inscrits
                </th>
                <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Statut
                </th>
                <th className="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-50">
              {filtered.map((course, i) => (
                <motion.tr key={course.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.025 }}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group">

                  {/* Titre */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0
                                      group-hover:bg-blue-100 transition-colors">
                        <span className="text-blue-500"><IcBook size={16} /></span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate max-w-[200px]">
                          {course.libelle}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Formateur */}
                  <td className="px-4 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[9px] font-bold text-slate-500 flex-shrink-0">
                        {course.formateur?.charAt(0) || "?"}
                      </div>
                      <p className="text-sm text-slate-600 truncate max-w-[120px]">{course.formateur || "—"}</p>
                    </div>
                  </td>

                  {/* Catégorie */}
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <span className="text-xs px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg font-medium">
                      {course.categorie || "Non définie"}
                    </span>
                  </td>

                  {/* Prix */}
                  <td className="px-4 py-4">
                    <p className="text-sm font-bold text-slate-800">
                      {Number(course.prix) > 0
                        ? `${Number(course.prix).toLocaleString("fr-FR")} F`
                        : <span className="text-emerald-600 font-semibold">Gratuit</span>
                      }
                    </p>
                  </td>

                  {/* Inscrits */}
                  <td className="px-4 py-4 hidden sm:table-cell text-center">
                    <span className="text-sm font-semibold text-slate-700">{course.nb_inscrits}</span>
                  </td>

                  {/* Statut */}
                  <td className="px-4 py-4">
                    <FormationBadge statut={course.statut} />
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-1">
                      {/* Modifier — crayon SVG */}
                      <button
                        onClick={() => toast(`Modifier : ${course.libelle}`)}
                        title="Modifier"
                        className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150">
                        <IcEdit size={15} />
                      </button>
                      {/* Supprimer — corbeille SVG */}
                      <button
                        onClick={() => handleDelete(course.id, course.libelle)}
                        title="Supprimer"
                        className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150">
                        <IcTrash size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}

              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center">
                    <span className="text-slate-200 block mx-auto mb-3"><IcBook size={40} /></span>
                    <p className="text-sm font-semibold text-slate-500">Aucune formation trouvée</p>
                    <p className="text-xs text-slate-400 mt-1">Essayez d'ajuster vos filtres</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  ICÔNES SUPPLÉMENTAIRES
// ════════════════════════════════════════════════════════════════════════════
function IcMail({ size }) {
  return <IC size={size}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></IC>;
}
function IcUser({ size }) {
  return <IC size={size}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></IC>;
}
function IcShield({ size }) {
  return <IC size={size}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></IC>;
}
function IcBell2({ size }) {
  return <IC size={size}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></IC>;
}
function IcSave({ size }) {
  return <IC size={size}><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></IC>;
}
function IcEye({ size }) {
  return <IC size={size}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></IC>;
}
function IcGlobe({ size }) {
  return <IC size={size}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></IC>;
}

// ════════════════════════════════════════════════════════════════════════════
//  VUE ÉTUDIANTS
// ════════════════════════════════════════════════════════════════════════════
function AdminStudentsView() {
  const [students,   setStudents]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);
  const [search,     setSearch]     = useState("");
  const [univFilter, setUnivFilter] = useState("all");
  const [univs,      setUnivs]      = useState([]);

  const fetchStudents = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const token = localStorage.getItem("senelearn_token");
      const res   = await fetch(`${API}/api/admin/etudiants`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error(`Erreur ${res.status}`);
      const data  = await res.json();
      if (!data.success) throw new Error(data.error || "Erreur");
      setStudents(data.etudiants);
      const u = [...new Set(data.etudiants.map(s => s.universite).filter(Boolean))];
      setUnivs(u);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    const matchQ = !search || `${s.prenom} ${s.nom} ${s.email}`.toLowerCase().includes(q);
    const matchU = univFilter === "all" || s.universite === univFilter;
    return matchQ && matchU;
  });

  const totalActifs = students.filter(s => s.nb_formations > 0).length;
  const progMoy = students.length
    ? Math.round(students.reduce((a, s) => a + Number(s.progression_moy), 0) / students.length)
    : 0;

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-5">

      {/* KPI mini */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total inscrits",   value: students.length, icon: IcStudents,  bg: "bg-blue-50",    color: "text-blue-600"    },
          { label: "Étudiants actifs", value: totalActifs,     icon: IcEye,       bg: "bg-emerald-50", color: "text-emerald-600" },
          { label: "Progression moy.", value: progMoy,         icon: IcTrendUp,   bg: "bg-amber-50",   color: "text-amber-600", unit: "%" },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${k.bg} flex-shrink-0`}>
              <span className={k.color}><k.icon size={20} /></span>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900">
                <CountUp end={k.value} duration={1.8} />{k.unit || ""}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{k.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Annuaire des Étudiants</h3>
            <p className="text-xs text-slate-400 mt-0.5">{filtered.length} étudiant{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <div className="sm:ml-auto flex items-center gap-2 flex-wrap">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><IcSearch size={13} /></span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, email…"
                className="pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-700
                           placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-44 transition-all" />
            </div>
            <div className="relative">
              <select value={univFilter} onChange={e => setUnivFilter(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl
                           text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all cursor-pointer">
                <option value="all">Toutes universités</option>
                {univs.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"><IcChevronDown size={12} /></span>
            </div>
            <button className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors">
              <IcDownload size={13} />Exporter
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">{Array(6).fill(0).map((_,i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : error ? (
          <div className="py-20 text-center">
            <span className="text-red-300 block mb-3"><IcAlert size={36} /></span>
            <p className="text-sm text-slate-500 mb-3">{error}</p>
            <button onClick={fetchStudents} className="text-xs text-blue-600 hover:underline">Réessayer</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {["Étudiant", "Email", "Université", "Formations", "Progression", "Actions"].map((h, i) => (
                    <th key={h} className={`px-${i===0?"6":"4"} py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400
                      ${i===1?"hidden md:table-cell":i===2?"hidden lg:table-cell":i===4?"hidden sm:table-cell":""}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((s, i) => (
                  <motion.tr key={s.id} initial={{opacity:0,y:3}} animate={{opacity:1,y:0}} transition={{delay:i*0.025}}
                    className="hover:bg-slate-50/80 transition-colors duration-150">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <AvatarInitials nom={s.nom} prenom={s.prenom} index={i} />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate">{s.prenom} {s.nom}</p>
                          <p className="text-xs text-slate-400 truncate">{s.universite}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <p className="text-sm text-slate-600 truncate max-w-[180px]">{s.email}</p>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg">{s.universite}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700">
                        <span className="text-blue-500"><IcBook size={13} /></span>
                        {s.nb_formations}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{
                            width: `${s.progression_moy}%`,
                            background: s.progression_moy>=80?"#10b981":s.progression_moy>=40?"#3b82f6":"#94a3b8"
                          }} />
                        </div>
                        <span className="text-xs font-medium text-slate-500 w-8">{Math.round(s.progression_moy)}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <button className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                        <IcEye size={15} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="py-16 text-center">
                    <span className="text-slate-200 block mb-3"><IcStudents size={36} /></span>
                    <p className="text-sm text-slate-400">Aucun étudiant trouvé</p>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  VUE PAIEMENTS
// ════════════════════════════════════════════════════════════════════════════
function AdminPaymentsView() {
  const [payments,  setPayments]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);
  const [search,    setSearch]    = useState("");
  const [statut,    setStatut]    = useState("all");

  const fetchPayments = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const token = localStorage.getItem("senelearn_token");
      const res   = await fetch(`${API}/api/admin/paiements`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error(`Erreur ${res.status}`);
      const data  = await res.json();
      if (!data.success) throw new Error(data.error || "Erreur");
      setPayments(data.paiements);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  const filtered = payments.filter(p => {
    const q = search.toLowerCase();
    const matchQ = !search || `${p.prenom} ${p.nom} ${p.formation}`.toLowerCase().includes(q);
    const matchS = statut === "all" || p.statut_paiement === statut;
    return matchQ && matchS;
  });

  const totalRevenu  = payments.reduce((a, p) => a + Number(p.montant), 0);
  const revenuMois   = payments.filter(p => {
    const d = new Date(p.date);
    const n = new Date();
    return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
  }).reduce((a, p) => a + Number(p.montant), 0);

  const STATUT_PAY = {
    paye:      { label: "Payé",       bg: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
    en_attente:{ label: "En attente", bg: "bg-amber-50 text-amber-700 border border-amber-200"       },
    gratuit:   { label: "Gratuit",    bg: "bg-slate-100 text-slate-500 border border-slate-200"      },
  };

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-5">

      {/* KPI */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Revenus totaux",   value: totalRevenu,        unit:" FCFA", icon: IcPayments,  bg:"bg-blue-50",    color:"text-blue-600"    },
          { label: "Revenus ce mois",  value: revenuMois,         unit:" FCFA", icon: IcTrendUp,   bg:"bg-emerald-50", color:"text-emerald-600"  },
          { label: "Transactions",     value: payments.length,    unit:"",      icon: IcBook,      bg:"bg-indigo-50",  color:"text-indigo-600"   },
          { label: "Formations payantes", value: payments.filter(p=>Number(p.montant)>0).length, unit:"", icon:IcTrophy, bg:"bg-amber-50", color:"text-amber-600" },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className={`p-2.5 rounded-xl ${k.bg} w-fit mb-3`}>
              <span className={k.color}><k.icon size={18} /></span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">
              <CountUp end={k.value} duration={1.8} separator=" " />{k.unit}
            </p>
            <p className="text-xs text-slate-500 mt-1">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Table transactions */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Historique des Transactions</h3>
            <p className="text-xs text-slate-400 mt-0.5">{filtered.length} transaction{filtered.length!==1?"s":""}</p>
          </div>
          <div className="sm:ml-auto flex items-center gap-2 flex-wrap">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><IcSearch size={13} /></span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Étudiant, formation…"
                className="pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-700
                           placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-44 transition-all" />
            </div>
            <div className="relative">
              <select value={statut} onChange={e=>setStatut(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl
                           text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all cursor-pointer">
                <option value="all">Tous les statuts</option>
                <option value="paye">Payé</option>
                <option value="en_attente">En attente</option>
                <option value="gratuit">Gratuit</option>
              </select>
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"><IcChevronDown size={12} /></span>
            </div>
            <button className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors">
              <IcDownload size={13} />Exporter
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">{Array(6).fill(0).map((_,i)=><Skeleton key={i} className="h-14"/>)}</div>
        ) : error ? (
          <div className="py-20 text-center">
            <span className="text-red-300 block mb-3"><IcAlert size={36}/></span>
            <p className="text-sm text-slate-500 mb-3">{error}</p>
            <button onClick={fetchPayments} className="text-xs text-blue-600 hover:underline">Réessayer</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {["Étudiant","Formation","Montant","Date","Statut"].map((h,i) => (
                    <th key={h} className={`px-${i===0?"6":"4"} py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400
                      ${i===1?"hidden md:table-cell":i===3?"hidden sm:table-cell":""}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((p, i) => {
                  const scfg = STATUT_PAY[p.statut_paiement] || STATUT_PAY.gratuit;
                  return (
                    <motion.tr key={i} initial={{opacity:0,y:3}} animate={{opacity:1,y:0}} transition={{delay:i*0.025}}
                      className="hover:bg-slate-50/80 transition-colors duration-150">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <AvatarInitials nom={p.nom} prenom={p.prenom} index={i}/>
                          <p className="text-sm font-semibold text-slate-800">{p.prenom} {p.nom}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <p className="text-sm text-slate-600 truncate max-w-[200px]">{p.formation}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-sm font-bold text-slate-800">
                          {Number(p.montant)>0
                            ? <span className="text-emerald-600">{Number(p.montant).toLocaleString("fr-FR")} FCFA</span>
                            : <span className="text-slate-400">Gratuit</span>}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell">
                        <p className="text-sm text-slate-500">{timeAgo(p.date)}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${scfg.bg}`}>
                          {scfg.label}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
                {filtered.length===0 && (
                  <tr><td colSpan={5} className="py-16 text-center">
                    <span className="text-slate-200 block mb-3"><IcPayments size={36}/></span>
                    <p className="text-sm text-slate-400">Aucune transaction trouvée</p>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  VUE PARAMÈTRES
// ════════════════════════════════════════════════════════════════════════════
function AdminSettingsView() {
  const [tab,      setTab]      = useState("general");
  const [saved,    setSaved]    = useState(false);
  const [general,  setGeneral]  = useState({
    nom_plateforme: "SeneLearn",
    email_contact:  "contact@senelearn.sn",
    langue:         "fr",
    fuseau:         "Africa/Dakar",
    maintenance:    false,
    inscriptions:   true,
  });
  const [securite, setSecurite] = useState({
    session_duree:  "24",
    double_auth:    false,
    tentatives_max: "5",
  });
  const [notifs,   setNotifs]   = useState({
    new_inscription: true,
    quiz_complete:   true,
    certif_emis:     true,
    paiement:        false,
    rapport_hebdo:   true,
  });

  const handleSave = () => {
    setSaved(true);
    toast.success("Paramètres sauvegardés avec succès");
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ checked, onChange }) => (
    <button onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none
        ${checked ? "bg-blue-600" : "bg-slate-200"}`}>
      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200
        ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );

  const Field = ({ label, hint, children }) => (
    <div className="flex items-start justify-between py-4 border-b border-slate-100 last:border-0">
      <div className="flex-1 min-w-0 pr-8">
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        {hint && <p className="text-xs text-slate-400 mt-0.5">{hint}</p>}
      </div>
      <div className="flex-shrink-0 flex items-center">{children}</div>
    </div>
  );

  const Input = ({ value, onChange, type="text" }) => (
    <input type={type} value={value} onChange={e=>onChange(e.target.value)}
      className="w-56 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800
                 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all" />
  );

  const Select = ({ value, onChange, options }) => (
    <div className="relative">
      <select value={value} onChange={e=>onChange(e.target.value)}
        className="appearance-none w-56 pl-3 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl
                   text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 cursor-pointer">
        {options.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"><IcChevronDown size={12}/></span>
    </div>
  );

  const TABS_PARAM = [
    { id:"general",  label:"Général",       Icon: IcGlobe   },
    { id:"securite", label:"Sécurité",      Icon: IcShield  },
    { id:"notifs",   label:"Notifications", Icon: IcBell2   },
  ];

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-5">

      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Paramètres de la plateforme</h2>
          <p className="text-xs text-slate-400 mt-0.5">Configuration globale de SeneLearn</p>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-blue-200">
          <IcSave size={15} />
          {saved ? "Sauvegardé !" : "Sauvegarder"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Menu latéral des onglets paramètres */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-3 h-fit">
          {TABS_PARAM.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5
                ${tab===t.id ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"}`}>
              <span className={tab===t.id ? "text-white" : "text-slate-400"}><t.Icon size={16}/></span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Contenu de l'onglet */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{opacity:0,x:8}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-8}}
              transition={{duration:0.2}} className="px-6 py-2">

              {tab === "general" && <>
                <div className="py-4 border-b border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Informations générales</p>
                </div>
                <Field label="Nom de la plateforme" hint="Affiché dans les emails et le navigateur">
                  <Input value={general.nom_plateforme} onChange={v=>setGeneral(g=>({...g,nom_plateforme:v}))} />
                </Field>
                <Field label="Email de contact" hint="Adresse pour les notifications système">
                  <Input value={general.email_contact} onChange={v=>setGeneral(g=>({...g,email_contact:v}))} type="email" />
                </Field>
                <Field label="Langue par défaut" hint="Langue de l'interface utilisateur">
                  <Select value={general.langue} onChange={v=>setGeneral(g=>({...g,langue:v}))}
                    options={[{v:"fr",l:"Français"},{v:"en",l:"English"},{v:"wo",l:"Wolof"}]} />
                </Field>
                <Field label="Fuseau horaire" hint="Utilisé pour les dates et heures">
                  <Select value={general.fuseau} onChange={v=>setGeneral(g=>({...g,fuseau:v}))}
                    options={[{v:"Africa/Dakar",l:"Africa/Dakar (UTC+0)"},{v:"Europe/Paris",l:"Europe/Paris (UTC+1)"}]} />
                </Field>
                <div className="py-4 mt-2 border-b border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">État de la plateforme</p>
                </div>
                <Field label="Mode maintenance" hint="Désactive l'accès aux étudiants et formateurs">
                  <Toggle checked={general.maintenance} onChange={v=>setGeneral(g=>({...g,maintenance:v}))} />
                </Field>
                <Field label="Nouvelles inscriptions" hint="Autoriser les nouveaux comptes étudiants">
                  <Toggle checked={general.inscriptions} onChange={v=>setGeneral(g=>({...g,inscriptions:v}))} />
                </Field>
              </>}

              {tab === "securite" && <>
                <div className="py-4 border-b border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Sécurité et accès</p>
                </div>
                <Field label="Durée de session (heures)" hint="Déconnexion automatique après cette durée">
                  <Select value={securite.session_duree} onChange={v=>setSecurite(s=>({...s,session_duree:v}))}
                    options={[{v:"1",l:"1 heure"},{v:"8",l:"8 heures"},{v:"24",l:"24 heures"},{v:"168",l:"7 jours"}]} />
                </Field>
                <Field label="Double authentification" hint="Activer la 2FA pour les comptes admin">
                  <Toggle checked={securite.double_auth} onChange={v=>setSecurite(s=>({...s,double_auth:v}))} />
                </Field>
                <Field label="Tentatives de connexion max." hint="Avant blocage temporaire du compte">
                  <Select value={securite.tentatives_max} onChange={v=>setSecurite(s=>({...s,tentatives_max:v}))}
                    options={[{v:"3",l:"3 tentatives"},{v:"5",l:"5 tentatives"},{v:"10",l:"10 tentatives"}]} />
                </Field>
                <div className="py-6">
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                    <span className="text-amber-500 flex-shrink-0 mt-0.5"><IcAlert size={16}/></span>
                    <div>
                      <p className="text-sm font-semibold text-amber-800">Journal d'activité</p>
                      <p className="text-xs text-amber-600 mt-0.5">Les connexions admin sont enregistrées automatiquement. Accédez aux logs via votre serveur.</p>
                    </div>
                  </div>
                </div>
              </>}

              {tab === "notifs" && <>
                <div className="py-4 border-b border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Alertes email admin</p>
                </div>
                {[
                  { key:"new_inscription", label:"Nouvelle inscription",   hint:"Recevoir un email à chaque inscription" },
                  { key:"quiz_complete",   label:"Quiz complété",          hint:"Alerte quand un étudiant termine un quiz" },
                  { key:"certif_emis",     label:"Certificat émis",        hint:"Notification à chaque certification" },
                  { key:"paiement",        label:"Transaction effectuée",  hint:"Alerte pour chaque paiement enregistré" },
                  { key:"rapport_hebdo",   label:"Rapport hebdomadaire",   hint:"Résumé des activités chaque lundi matin" },
                ].map(n => (
                  <Field key={n.key} label={n.label} hint={n.hint}>
                    <Toggle checked={notifs[n.key]} onChange={v=>setNotifs(ns=>({...ns,[n.key]:v}))} />
                  </Field>
                ))}
                <div className="py-6">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                    <span className="text-blue-500 flex-shrink-0 mt-0.5"><IcMail size={16}/></span>
                    <div>
                      <p className="text-sm font-semibold text-blue-800">Configuration SMTP</p>
                      <p className="text-xs text-blue-600 mt-0.5">Les emails sont envoyés via la configuration définie dans le fichier <code className="bg-blue-100 px-1 rounded">.env</code> du serveur.</p>
                    </div>
                  </div>
                </div>
              </>}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  PLACEHOLDER VIEW (sections à venir)
// ════════════════════════════════════════════════════════════════════════════
function PlaceholderView({ title, Icon, description }) {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible"
      className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center py-28 px-8">
      <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-5">
        <span className="text-slate-300"><Icon size={28} /></span>
      </div>
      <h2 className="text-lg font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-sm text-slate-400 text-center max-w-xs leading-relaxed">
        {description || "Cette section est en cours de développement et sera disponible prochainement."}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        En construction
      </span>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  MAIN EXPORT
// ════════════════════════════════════════════════════════════════════════════
export default function AdminMasterDashboard() {
  const [stats,       setStats]       = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);
  const [activeTab,   setActiveTab]   = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("senelearn_token");
      const res   = await fetch(`${API}/api/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Erreur ${res.status} — accès refusé ou serveur indisponible`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Erreur inconnue");
      setStats(data);
    } catch (e) {
      setError(e.message);
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const TAB_VIEWS = {
    dashboard:  <DashboardView stats={stats} loading={loading} />,
    formations: <AdminCoursesView />,
    etudiants:  <AdminStudentsView />,
    formateurs: <PlaceholderView title="Gestion des Formateurs" Icon={IcTeachers}
                  description="Validez les profils, gérez les affectations aux formations et suivez les performances." />,
    paiements:  <AdminPaymentsView />,
    parametres: <AdminSettingsView />,
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── Sidebar ── */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)} />

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        <Header
          onMenuOpen={() => setSidebarOpen(true)}
          onRefresh={fetchStats}
          loading={loading}
          activeTab={activeTab}
          onTabChange={setActiveTab} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1400px] mx-auto px-5 py-6">

            {/* Error banner */}
            <AnimatePresence>
              {error && (
                <motion.div key="err"
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mb-5 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                  <span className="flex-shrink-0"><IcAlert size={16} /></span>
                  {error}
                  <button onClick={fetchStats} className="ml-auto text-xs underline hover:no-underline font-medium">
                    Réessayer
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} variants={pageVariants} initial="hidden" animate="visible" exit="exit">
                {TAB_VIEWS[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Status bar */}
        <div className="h-8 bg-white border-t border-slate-100 px-5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] text-slate-400 font-medium">Système opérationnel</span>
          </div>
          <span className="text-[10px] text-slate-300">
            {stats?.generated_at ? `Actualisé ${timeAgo(stats.generated_at)}` : "SeneLearn Admin v2.0"}
          </span>
        </div>
      </div>
    </div>
  );
}
