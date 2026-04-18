import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import CountUp from "react-countup";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  UsersIcon, AcademicCapIcon, BanknotesIcon,
  ChartBarIcon, TrophyIcon, ClockIcon,
  ArrowTrendingUpIcon, BoltIcon, SparklesIcon,
  DocumentArrowDownIcon, CheckCircleIcon,
  SignalIcon, BeakerIcon, BuildingLibraryIcon,
} from "@heroicons/react/24/outline";
import { CheckCircleIcon as CheckCircleSolid } from "@heroicons/react/24/solid";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

// ── Palette ──────────────────────────────────────────────────────────────────
const NEON = {
  cyan:    "#06b6d4",
  purple:  "#a855f7",
  amber:   "#f59e0b",
  emerald: "#10b981",
  rose:    "#f43f5e",
  blue:    "#3b82f6",
  indigo:  "#6366f1",
};

const UNIV_COLORS = ["#06b6d4","#a855f7","#f59e0b","#10b981","#f43f5e","#3b82f6"];

// ── Variants Framer Motion ────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } },
});
const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, delay } },
});

// ── Custom Tooltip ────────────────────────────────────────────────────────────
function GlassTooltip({ active, payload, label, unit = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-4 py-3 rounded-xl border border-white/10"
      style={{ background: "rgba(2,12,27,0.92)", backdropFilter: "blur(16px)",
               boxShadow: "0 8px 32px rgba(6,182,212,0.18)" }}>
      <p className="text-xs text-cyan-400 font-semibold mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-bold" style={{ color: p.color }}>
          {p.value}{unit} <span className="text-white/40 font-normal text-xs">{p.name}</span>
        </p>
      ))}
    </div>
  );
}

// ── Custom Donut Label ────────────────────────────────────────────────────────
function DonutLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) {
  if (percent < 0.06) return null;
  const R = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + R * Math.cos(-midAngle * Math.PI / 180);
  const y = cy + R * Math.sin(-midAngle * Math.PI / 180);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      style={{ fontSize: 11, fontWeight: 700, pointerEvents: "none" }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

// ── Stat KPI Card ─────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, unit = "", sub, color, delay, prefix = "" }) {
  return (
    <motion.div variants={fadeUp(delay)} initial="hidden" animate="visible"
      whileHover={{ y: -4, scale: 1.015 }}
      className="relative rounded-2xl p-5 overflow-hidden cursor-default"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: `1px solid ${color}28`,
        backdropFilter: "blur(20px)",
        boxShadow: `0 0 0 1px ${color}10, 0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 ${color}15`,
      }}>
      {/* Ambient glow */}
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 blur-2xl"
        style={{ background: color }} />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium mb-1" style={{ color: `${color}cc` }}>{label}</p>
          <p className="text-2xl font-extrabold text-white tracking-tight">
            {prefix}
            <CountUp end={typeof value === "number" ? value : 0}
              duration={2.2} separator=" " decimals={Number.isInteger(value) ? 0 : 1} />
            {unit && <span className="text-sm font-normal text-white/40 ml-1">{unit}</span>}
          </p>
          {sub && <p className="text-xs text-white/30 mt-1">{sub}</p>}
        </div>
        <div className="p-2.5 rounded-xl flex-shrink-0"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }} />
    </motion.div>
  );
}

// ── Section title ─────────────────────────────────────────────────────────────
function SectionTitle({ children, icon: Icon, color = NEON.cyan, delay = 0 }) {
  return (
    <motion.div variants={fadeUp(delay)} initial="hidden" animate="visible"
      className="flex items-center gap-3 mb-5">
      <div className="p-1.5 rounded-lg" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: `${color}cc` }}>
        {children}
      </h2>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${color}40, transparent)` }} />
    </motion.div>
  );
}

// ── Glass Panel ───────────────────────────────────────────────────────────────
function GlassPanel({ children, className = "", delay = 0, glow = NEON.cyan }) {
  return (
    <motion.div variants={fadeUp(delay)} initial="hidden" animate="visible"
      className={`rounded-2xl p-5 relative overflow-hidden ${className}`}
      style={{
        background: "rgba(255,255,255,0.022)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(24px)",
        boxShadow: `0 0 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${glow}50, transparent)` }} />
      {children}
    </motion.div>
  );
}

// ── Activity Item ─────────────────────────────────────────────────────────────
const STATUT_CONFIG = {
  en_cours:  { label: "En cours",  color: NEON.cyan,    dot: "animate-pulse" },
  termine:   { label: "Terminé",   color: NEON.emerald, dot: "" },
  abandonne: { label: "Abandonné", color: NEON.rose,    dot: "" },
  suspendu:  { label: "Suspendu",  color: NEON.amber,   dot: "" },
};

function ActivityItem({ item, index }) {
  const cfg  = STATUT_CONFIG[item.statut] || STATUT_CONFIG.en_cours;
  const initials = `${item.nom[0]}${item.prenom[0]}`.toUpperCase();
  const avatarColors = [NEON.cyan, NEON.purple, NEON.amber, NEON.emerald, NEON.rose, NEON.blue];
  const avatarColor  = avatarColors[index % avatarColors.length];

  const timeAgo = (() => {
    const diff = Date.now() - new Date(item.date_inscription).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1)  return "À l'instant";
    if (m < 60) return `il y a ${m}min`;
    const h = Math.floor(m / 60);
    if (h < 24) return `il y a ${h}h`;
    return `il y a ${Math.floor(h / 24)}j`;
  })();

  return (
    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:bg-white/[0.04] group">
      {/* Avatar */}
      <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white relative"
        style={{ background: `linear-gradient(135deg, ${avatarColor}60, ${avatarColor}20)`,
                 border: `1.5px solid ${avatarColor}50` }}>
        {initials}
        <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#020c1b] ${cfg.dot}`}
          style={{ background: cfg.color }} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white/90 truncate">
          {item.prenom} {item.nom}
        </p>
        <p className="text-xs text-white/40 truncate">{item.formation}</p>
      </div>

      {/* Right */}
      <div className="text-right flex-shrink-0">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold"
          style={{ background: `${cfg.color}18`, color: cfg.color, border: `1px solid ${cfg.color}30` }}>
          {cfg.label}
        </span>
        <p className="text-[10px] text-white/25 mt-0.5">{timeAgo}</p>
      </div>
    </motion.div>
  );
}

// ── Progress Bar animée ───────────────────────────────────────────────────────
function AnimatedProgressBar({ progress, color }) {
  return (
    <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
      <motion.div className="h-full rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ background: `linear-gradient(90deg, ${color}, ${color}80)`,
                 boxShadow: `0 0 10px ${color}60` }} />
    </div>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────────
function Skeleton({ className = "" }) {
  return (
    <div className={`rounded-lg animate-pulse ${className}`}
      style={{ background: "rgba(255,255,255,0.04)" }} />
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
export default function AdminMasterDashboard() {
  const [stats,      setStats]      = useState(null);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);
  const [reportStep, setReportStep] = useState(0); // 0=idle 1=running 2=done
  const [reportPct,  setReportPct]  = useState(0);
  const intervalRef = useRef(null);

  // Mouse parallax for ambient glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX  = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const glowY  = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("senelearn_token");
      const res   = await fetch(`${API}/api/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Accès refusé ou erreur serveur");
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

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleMouseMove = useCallback((e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }, [mouseX, mouseY]);

  // Report generator simulation
  const handleGenerateReport = () => {
    if (reportStep === 1) return;
    setReportStep(1);
    setReportPct(0);
    let pct = 0;
    intervalRef.current = setInterval(() => {
      pct += Math.random() * 12 + 3;
      if (pct >= 100) {
        pct = 100;
        clearInterval(intervalRef.current);
        setReportPct(100);
        setTimeout(() => setReportStep(2), 400);
        toast.success("Rapport global généré avec succès !", { icon: "📊" });
      } else {
        setReportPct(Math.round(pct));
      }
    }, 180);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const kpis = stats?.kpis || {};

  // ── Loading skeleton ─────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020c1b] p-6 space-y-6">
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-28" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Skeleton className="lg:col-span-2 h-72" />
          <Skeleton className="h-72" />
        </div>
        <Skeleton className="h-64" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  // ── Error state ──────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen bg-[#020c1b] flex items-center justify-center">
        <div className="text-center">
          <p className="text-rose-400 text-lg font-semibold mb-4">{error}</p>
          <button onClick={fetchStats}
            className="px-6 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/30 transition-colors">
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020c1b] text-white overflow-x-hidden"
      onMouseMove={handleMouseMove}>

      {/* ── Ambient background blobs ─────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div className="absolute w-[600px] h-[600px] rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: NEON.cyan, x: glowX, y: glowY,
                   translateX: "-50%", translateY: "-50%" }} />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.05] blur-[100px]"
          style={{ background: NEON.purple }} />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full opacity-[0.04] blur-[100px]"
          style={{ background: NEON.amber }} />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.018]"
          style={{ backgroundImage: "linear-gradient(rgba(6,182,212,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.8) 1px, transparent 1px)",
                   backgroundSize: "40px 40px" }} />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 py-6 space-y-7">

        {/* ── HEADER ─────────────────────────────────────────── */}
        <motion.header variants={fadeUp(0)} initial="hidden" animate="visible"
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6"
          style={{ borderBottom: "1px solid rgba(6,182,212,0.12)" }}>
          <div className="flex items-center gap-4">
            {/* Logo badge */}
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, rgba(6,182,212,0.3), rgba(168,85,247,0.2))",
                         border: "1px solid rgba(6,182,212,0.4)",
                         boxShadow: "0 0 20px rgba(6,182,212,0.25)" }}>
                <SparklesIcon className="w-6 h-6 text-cyan-400" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 animate-pulse border-2 border-[#020c1b]" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">
                <span style={{ background: "linear-gradient(90deg, #06b6d4, #a855f7)",
                               WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  SeneLearn
                </span>
                <span className="text-white/60 font-normal ml-2 text-base">Control Center</span>
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <SignalIcon className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-medium">Système opérationnel</span>
                <span className="text-white/20 text-xs">•</span>
                <span className="text-xs text-white/30">
                  {stats?.generated_at ? new Date(stats.generated_at).toLocaleString("fr-FR") : ""}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchStats}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
              style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.25)", color: NEON.cyan }}>
              <BoltIcon className="w-4 h-4" /> Actualiser
            </button>
          </div>
        </motion.header>

        {/* ── KPI CARDS ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <StatCard icon={UsersIcon}          label="Étudiants"         value={kpis.total_etudiants}      color={NEON.cyan}    delay={0.05} sub={`${kpis.etudiants_actifs} actifs/30j`} />
          <StatCard icon={AcademicCapIcon}    label="Formations"        value={kpis.total_formations}     color={NEON.purple}  delay={0.10} sub="publiées" />
          <StatCard icon={BanknotesIcon}      label="Revenus"           value={kpis.revenus_total}        color={NEON.amber}   delay={0.15} unit="FCFA" sub="toutes inscriptions" />
          <StatCard icon={ChartBarIcon}       label="Progression moy."  value={kpis.progression_moyenne}  color={NEON.emerald} delay={0.20} unit="%" sub="tous étudiants" />
          <StatCard icon={TrophyIcon}         label="Certificats"       value={kpis.total_certifications} color={NEON.rose}    delay={0.25} sub="émis" />
          <StatCard icon={ArrowTrendingUpIcon} label="Inscrip. ce mois" value={kpis.inscriptions_ce_mois} color={NEON.blue}    delay={0.30} sub={`${kpis.inscriptions_today} auj.`} />
        </div>

        {/* ── ROW 2 : Area Chart + Donut ─────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Area Chart */}
          <GlassPanel className="lg:col-span-2" delay={0.35} glow={NEON.cyan}>
            <SectionTitle icon={ArrowTrendingUpIcon} color={NEON.cyan}>
              Évolution des inscriptions — 30 derniers jours
            </SectionTitle>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={stats?.inscriptions_30j || []}
                margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={NEON.cyan}   stopOpacity={0.35} />
                    <stop offset="95%" stopColor={NEON.cyan}   stopOpacity={0}    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="jour" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                  tickLine={false} axisLine={false}
                  interval={Math.floor((stats?.inscriptions_30j?.length || 30) / 7)} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                  tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<GlassTooltip unit=" inscrip." />} />
                <Area type="monotone" dataKey="total" name="Inscriptions"
                  stroke={NEON.cyan} strokeWidth={2.5}
                  fill="url(#gradCyan)"
                  dot={false} activeDot={{ r: 5, fill: NEON.cyan, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassPanel>

          {/* Donut Chart */}
          <GlassPanel delay={0.40} glow={NEON.purple}>
            <SectionTitle icon={BuildingLibraryIcon} color={NEON.purple}>
              Par Université
            </SectionTitle>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={stats?.par_universite || []} dataKey="etudiants"
                  nameKey="Nom_Univ" cx="50%" cy="50%"
                  innerRadius={50} outerRadius={75}
                  paddingAngle={3}
                  labelLine={false} label={DonutLabel}>
                  {(stats?.par_universite || []).map((_, i) => (
                    <Cell key={i} fill={UNIV_COLORS[i % UNIV_COLORS.length]}
                      stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<GlassTooltip unit=" étud." />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="mt-1 space-y-1.5">
              {(stats?.par_universite || []).map((u, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: UNIV_COLORS[i % UNIV_COLORS.length] }} />
                    <span className="text-xs text-white/50 truncate max-w-[120px]">{u.Nom_Univ}</span>
                  </div>
                  <span className="text-xs font-bold" style={{ color: UNIV_COLORS[i % UNIV_COLORS.length] }}>
                    {u.etudiants}
                  </span>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* ── ROW 3 : Bar Chart formations ───────────────────── */}
        <GlassPanel delay={0.45} glow={NEON.amber}>
          <SectionTitle icon={ChartBarIcon} color={NEON.amber}>
            Performance par Formation — Nombre d'inscrits
          </SectionTitle>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats?.top_formations || []}
              margin={{ top: 8, right: 16, left: -20, bottom: 60 }}>
              <defs>
                <linearGradient id="gradBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={NEON.amber}  stopOpacity={0.9} />
                  <stop offset="100%" stopColor={NEON.purple} stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={true} vertical={false} />
              <XAxis dataKey="Libelle"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }}
                tickLine={false} axisLine={false}
                interval={0} angle={-35} textAnchor="end" />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<GlassTooltip unit=" inscrits" />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="inscrits" name="Inscrits" fill="url(#gradBar)"
                radius={[6, 6, 0, 0]} maxBarSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </GlassPanel>

        {/* ── ROW 4 : Catégories + Tendance mensuelle ─────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* Tendance mensuelle */}
          <GlassPanel className="lg:col-span-3" delay={0.50} glow={NEON.indigo}>
            <SectionTitle icon={BeakerIcon} color={NEON.indigo}>
              Tendance — 6 derniers mois
            </SectionTitle>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats?.tendance_mensuelle || []}
                margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradIndigo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor={NEON.indigo} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={NEON.blue}   stopOpacity={0.6} />
                  </linearGradient>
                  <linearGradient id="gradEmerald" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor={NEON.emerald} stopOpacity={0.7} />
                    <stop offset="100%" stopColor={NEON.emerald} stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="mois" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                  tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                  tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<GlassTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Legend formatter={(v) => <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>{v}</span>} />
                <Bar dataKey="inscriptions"      name="Inscriptions"      fill="url(#gradIndigo)"  radius={[4,4,0,0]} maxBarSize={40} />
                <Bar dataKey="etudiants_uniques" name="Étud. uniques" fill="url(#gradEmerald)" radius={[4,4,0,0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </GlassPanel>

          {/* Catégories */}
          <GlassPanel className="lg:col-span-2" delay={0.52} glow={NEON.emerald}>
            <SectionTitle icon={AcademicCapIcon} color={NEON.emerald}>
              Par Catégorie
            </SectionTitle>
            <div className="space-y-3 mt-1">
              {(stats?.par_categorie || []).map((cat, i) => {
                const maxIns = Math.max(...(stats?.par_categorie || []).map(c => c.inscriptions), 1);
                const pct    = Math.round((cat.inscriptions / maxIns) * 100);
                const c      = [NEON.emerald, NEON.cyan, NEON.purple, NEON.amber, NEON.rose, NEON.blue][i % 6];
                return (
                  <div key={i}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-white/60 truncate max-w-[160px]">{cat.categorie}</span>
                      <span className="font-bold ml-2" style={{ color: c }}>
                        {cat.inscriptions} inscrip.
                      </span>
                    </div>
                    <AnimatedProgressBar progress={pct} color={c} />
                  </div>
                );
              })}
              {(!stats?.par_categorie?.length) && (
                <p className="text-white/30 text-xs text-center py-4">Aucune donnée</p>
              )}
            </div>
          </GlassPanel>
        </div>

        {/* ── ROW 5 : Activity Feed + Report Generator ─────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Flux d'activité */}
          <GlassPanel delay={0.55} glow={NEON.cyan}>
            <div className="flex items-center justify-between mb-4">
              <SectionTitle icon={ClockIcon} color={NEON.cyan}>
                Flux d'activité en temps réel
              </SectionTitle>
              <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            </div>
            <div className="space-y-1">
              {(stats?.activite_recente || []).slice(0, 8).map((item, i) => (
                <ActivityItem key={i} item={item} index={i} />
              ))}
              {(!stats?.activite_recente?.length) && (
                <p className="text-white/30 text-sm text-center py-8">Aucune activité récente</p>
              )}
            </div>
          </GlassPanel>

          {/* Report Generator + KPI Summary */}
          <div className="space-y-4">
            {/* Rapport global */}
            <GlassPanel delay={0.57} glow={NEON.rose}>
              <SectionTitle icon={DocumentArrowDownIcon} color={NEON.rose}>
                Générer Rapport Global
              </SectionTitle>
              <p className="text-xs text-white/40 mb-5">
                Compile l'ensemble des indicateurs en un rapport PDF exportable.
              </p>

              <AnimatePresence mode="wait">
                {reportStep === 0 && (
                  <motion.button key="btn-idle"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    onClick={handleGenerateReport}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                    style={{ background: `linear-gradient(135deg, ${NEON.rose}30, ${NEON.purple}20)`,
                             border: `1px solid ${NEON.rose}40`, color: NEON.rose,
                             boxShadow: `0 0 20px ${NEON.rose}15` }}>
                    <DocumentArrowDownIcon className="w-4 h-4" />
                    Générer le rapport
                  </motion.button>
                )}

                {reportStep === 1 && (
                  <motion.div key="progress"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/50">Compilation en cours…</span>
                      <span className="font-bold" style={{ color: NEON.rose }}>{reportPct}%</span>
                    </div>
                    <AnimatedProgressBar progress={reportPct} color={NEON.rose} />
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {["Étudiants","Inscriptions","Formations","Certificats"].map((s, i) => (
                        <div key={s} className="flex items-center gap-2 text-xs text-white/30">
                          {reportPct > (i + 1) * 22
                            ? <CheckCircleSolid className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            : <div className="w-3.5 h-3.5 rounded-full border border-white/15 flex-shrink-0" />
                          }
                          {s}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {reportStep === 2 && (
                  <motion.div key="done"
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-4">
                    <CheckCircleIcon className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                    <p className="text-sm font-bold text-emerald-400">Rapport prêt !</p>
                    <p className="text-xs text-white/30 mb-3">Exporté le {new Date().toLocaleString("fr-FR")}</p>
                    <button onClick={() => setReportStep(0)}
                      className="text-xs text-white/30 hover:text-white/60 transition-colors underline">
                      Nouveau rapport
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassPanel>

            {/* Mini KPI recap */}
            <GlassPanel delay={0.60} glow={NEON.purple}>
              <SectionTitle icon={SparklesIcon} color={NEON.purple}>
                Indicateurs Clés
              </SectionTitle>
              <div className="space-y-3">
                {[
                  { label: "Taux de complétion",  value: kpis.taux_completion,      unit: "%",   color: NEON.emerald },
                  { label: "Total inscriptions",   value: kpis.total_inscriptions,   unit: "",    color: NEON.cyan    },
                  { label: "Étudiants actifs/30j", value: kpis.etudiants_actifs,     unit: "",    color: NEON.purple  },
                  { label: "Inscrip. aujourd'hui", value: kpis.inscriptions_today,   unit: "",    color: NEON.amber   },
                ].map(({ label, value, unit, color }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-xs text-white/45">{label}</span>
                    <span className="text-sm font-bold" style={{ color }}>
                      <CountUp end={value || 0} duration={2} decimals={Number.isInteger(value) ? 0 : 1} />
                      {unit}
                    </span>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </div>

        {/* ── Footer ──────────────────────────────────────────── */}
        <motion.footer variants={fadeIn(0.7)} initial="hidden" animate="visible"
          className="text-center py-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-[11px] text-white/20">
            SeneLearn Control Center · Données en temps réel · {new Date().getFullYear()}
          </p>
        </motion.footer>

      </div>
    </div>
  );
}
