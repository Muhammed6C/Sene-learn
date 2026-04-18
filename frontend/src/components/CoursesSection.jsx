import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import CourseCard from "./CourseCard";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

const FILTERS = ["Tous", "Gratuit", "Certifiant", "Populaires"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

// Images de fallback par catégorie (Unsplash, format w=800)
const CATEGORY_IMAGES = {
  "IA":              "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
  "Data":            "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
  "Machine":         "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
  "Dev":             "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
  "Web":             "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
  "Programm":        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
  "Management":      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  "Leadership":      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  "Santé":           "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
  "Épidémio":        "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800&q=80",
  "Finance":         "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  "Comptab":         "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  "SYSCO":           "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  "Droit":           "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
  "OHADA":           "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
  "Anglais":         "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80",
  "Français":        "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80",
  "Langue":          "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80",
};

// Fallbacks génériques par index (si aucune catégorie ne correspond)
const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
  "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
  "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80",
];

function getImage(formation, index) {
  // Priorité 1 : image stockée en base
  if (formation.image_couverture) return formation.image_couverture;
  // Priorité 2 : correspondance par catégorie ou titre
  const haystack = `${formation.categorie || ""} ${formation.Libelle || ""}`;
  for (const [key, url] of Object.entries(CATEGORY_IMAGES)) {
    if (haystack.toLowerCase().includes(key.toLowerCase())) return url;
  }
  // Priorité 3 : fallback générique par position
  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

const MOCK_META = [
  { rating: 4.9, reviewCount: 1842, tag: "Bestseller" },
  { rating: 4.8, reviewCount: 2130, tag: "Top ventes" },
  { rating: 4.7, reviewCount:  976, tag: null         },
  { rating: 4.6, reviewCount:  642, tag: null         },
  { rating: 4.8, reviewCount: 1203, tag: "Nouveau"    },
  { rating: 4.5, reviewCount:  487, tag: null         },
  { rating: 4.7, reviewCount:  810, tag: null         },
  { rating: 4.6, reviewCount:  523, tag: "Nouveau"    },
];

function mapFormation(f, index) {
  const meta = MOCK_META[index % MOCK_META.length];
  return {
    id:            f.Formation_ID,
    title:         f.Libelle,
    university:    f.Nom_Univ,
    instructor:    f.formateur_nom || "Formateur SeneLearn",
    category:      f.categorie     || "Formation",
    image:         getImage(f, index),
    price:         Number(f.prix) || 0,
    originalPrice: Number(f.prix) > 0 ? Math.round(Number(f.prix) * 1.4) : null,
    duration:      f.Duree_Formation ? `${f.Duree_Formation}h de contenu` : "Durée variable",
    level:         "Tous niveaux",
    certified:     true,
    rating:        meta.rating,
    reviewCount:   meta.reviewCount,
    tag:           Number(f.prix) === 0 ? "Gratuit" : meta.tag,
  };
}

export default function CoursesSection() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [courses,      setCourses]      = useState([]);
  const [loading,      setLoading]      = useState(true);

  useEffect(() => {
    fetch(`${API}/api/formations`)
      .then(r => r.json())
      .then(data => {
        const list = (data.data || []).map(mapFormation);
        setCourses(list);
      })
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = courses.filter(c => {
    if (activeFilter === "Tous")       return true;
    if (activeFilter === "Gratuit")    return c.price === 0;
    if (activeFilter === "Certifiant") return c.certified;
    if (activeFilter === "Populaires") return c.reviewCount > 1000;
    return true;
  });

  return (
    <section id="formations" className="py-24 bg-brand-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-blue/8 border border-brand-blue/15 text-brand-blue text-xs font-semibold mb-3">
              <i className="fa-solid fa-fire"></i>
              Formations phares
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-night">
              Les plus <span className="text-gradient">plébiscitées</span>
            </h2>
          </div>
          <a href="#toutes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline underline-offset-4 flex-shrink-0">
            Voir tout le catalogue
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </a>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map(f => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeFilter === f
                  ? "bg-brand-blue text-white shadow-md"
                  : "glass border border-brand-blue/15 text-slate-600 hover:text-brand-blue hover:bg-brand-sky/20"
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>

        {/* Skeletons pendant le chargement */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100/80 animate-pulse">
                <div className="h-44 bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-slate-200 rounded w-1/3" />
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                  <div className="h-8 bg-slate-200 rounded w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Grid des cours */}
        {!loading && (
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.length > 0
              ? filtered.map(course => (
                  <motion.div key={course.id} variants={cardVariants}>
                    <CourseCard course={course} />
                  </motion.div>
                ))
              : (
                <div className="col-span-3 py-16 text-center text-slate-400">
                  <i className="fa-solid fa-book-open text-4xl mb-3 block opacity-30" />
                  <p className="text-sm">Aucune formation dans cette catégorie</p>
                </div>
              )
            }
          </motion.div>
        )}
      </div>
    </section>
  );
}
