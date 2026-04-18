import React, { useState } from "react";
import { motion } from "framer-motion";
import CourseCard from "./CourseCard";

const FILTERS = ["Tous", "Gratuit", "Certifiant", "Populaires", "Nouveaux"];

const COURSES = [
  {
    id: 1,
    title: "Intelligence Artificielle & Machine Learning",
    university: "UCAD",
    universityLogo: null,
    instructor: "Pr. Ibrahima Diallo",
    category: "IA & Data",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    rating: 4.9,
    reviewCount: 1842,
    price: 45000,
    originalPrice: 75000,
    duration: "24h de contenu",
    level: "Intermédiaire",
    certified: true,
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Développement Web Fullstack (PHP & React)",
    university: "UGB",
    universityLogo: null,
    instructor: "Dr. Moussa Sow",
    category: "Dev Web",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    rating: 4.8,
    reviewCount: 2130,
    price: 35000,
    originalPrice: 60000,
    duration: "38h de contenu",
    level: "Tous niveaux",
    certified: true,
    tag: "Top ventes",
  },
  {
    id: 3,
    title: "Management Stratégique & Leadership",
    university: "UCAD",
    universityLogo: null,
    instructor: "Pr. Fatou Ndiaye",
    category: "Management",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    rating: 4.7,
    reviewCount: 976,
    price: 0,
    originalPrice: null,
    duration: "16h de contenu",
    level: "Débutant",
    certified: true,
    tag: "Gratuit",
  },
  {
    id: 4,
    title: "Santé Publique & Épidémiologie",
    university: "FMPOS",
    universityLogo: null,
    instructor: "Dr. Aïssatou Bah",
    category: "Santé",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    rating: 4.6,
    reviewCount: 642,
    price: 28000,
    originalPrice: 50000,
    duration: "20h de contenu",
    level: "Intermédiaire",
    certified: true,
    tag: null,
  },
  {
    id: 5,
    title: "Finance Islamique & Microfinance",
    university: "UZK",
    universityLogo: null,
    instructor: "Pr. Cheikh Tidiane Sy",
    category: "Finance",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    rating: 4.8,
    reviewCount: 1203,
    price: 40000,
    originalPrice: 65000,
    duration: "28h de contenu",
    level: "Avancé",
    certified: true,
    tag: "Nouveau",
  },
  {
    id: 6,
    title: "Droit des Affaires OHADA",
    university: "UCAD",
    universityLogo: null,
    instructor: "Dr. Mariama Fall",
    category: "Droit",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    rating: 4.5,
    reviewCount: 487,
    price: 32000,
    originalPrice: null,
    duration: "18h de contenu",
    level: "Intermédiaire",
    certified: true,
    tag: null,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function CoursesSection() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filtered = COURSES.filter((c) => {
    if (activeFilter === "Tous")      return true;
    if (activeFilter === "Gratuit")   return c.price === 0;
    if (activeFilter === "Certifiant") return c.certified;
    if (activeFilter === "Populaires") return c.reviewCount > 1000;
    if (activeFilter === "Nouveaux")  return c.tag === "Nouveau";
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
          <a
            href="#toutes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline underline-offset-4 flex-shrink-0"
          >
            Voir tout le catalogue
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </a>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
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

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((course) => (
            <motion.div key={course.id} variants={cardVariants}>
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
