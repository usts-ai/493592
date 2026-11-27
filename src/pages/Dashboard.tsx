import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import ActivityChart from "../components/ActivityChart";
import CategoryChart from "../components/CategoryChart";
import ModuleCard from "../components/ModuleCard";
import ActivityFeed from "../components/ActivityFeed";
import CertificateBanner from "../components/CertificateBanner";
import { stats, modules } from "../data/mockData";

const Dashboard: React.FC = () => {
  const [activeSection, setActiveSection] = useState("vue");
  const [filter, setFilter] = useState("Tous");
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const navigate = (id: string) => {
    setActiveSection(id);
    const el = sectionRefs.current[id];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const ids = ["vue", "modules", "apprenants", "stats", "attestations"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const categories = ["Tous", "Environnement", "Sécurité", "Soft skills", "Conformité", "Management"];
  const filtered =
    filter === "Tous" ? modules : modules.filter((m) => m.category === filter);

  const learners = [
    { name: "Marie Dupont", modules: 12, progress: 94, badge: "Expert" },
    { name: "Jean Martin", modules: 8, progress: 78, badge: "Avancé" },
    { name: "Sophie Bernard", modules: 15, progress: 100, badge: "Certifié" },
    { name: "Lucas Petit", modules: 5, progress: 42, badge: "Débutant" },
    { name: "Emma Rousseau", modules: 10, progress: 86, badge: "Avancé" },
    { name: "Thomas Leroy", modules: 7, progress: 65, badge: "Intermédiaire" },
  ];

  return (
    <div className="min-h-screen bg-[#f5fafc] overflow-x-hidden">
      <Header activeSection={activeSection} onNavigate={navigate} />

      <section
        ref={heroRef}
        id="vue"
        className="relative pt-24 md:pt-28 pb-12 md:pb-16 overflow-hidden"
      >
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80"
            alt="Formation collaborative"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#87CEFA]/85 via-[#f5fafc]/92 to-[#66BB6A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f5fafc] via-transparent to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl mb-10 md:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-[#66BB6A] mb-4 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#66BB6A] animate-pulse" />
                Tableau de bord administrateur
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1a3a4a] leading-[1.1] tracking-tight mb-4"
            >
              Votre plateforme{" "}
              <span className="bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] bg-clip-text text-transparent">
                LMS
              </span>{" "}
              en un coup d&apos;œil
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-lg"
            >
              Suivez les inscriptions, la progression des apprenants, les quiz
              et les attestations sur une interface moderne, multilingue et
              conforme RGPD.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {stats.map((s, i) => (
              <StatCard key={s.id} {...s} delay={0.15 + i * 0.1} />
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="stats"
        ref={(el) => {
          sectionRefs.current.stats = el;
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-xl md:text-2xl font-extrabold text-[#1a3a4a]">Statistiques d&apos;utilisation</h2>
          <p className="text-sm text-slate-400 mt-1">Données exportables CSV / Excel</p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          <div className="lg:col-span-2">
            <ActivityChart />
          </div>
          <CategoryChart />
        </div>
      </section>

      <section
        id="modules"
        ref={(el) => {
          sectionRefs.current.modules = el;
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl md:text-2xl font-extrabold text-[#1a3a4a]">Catalogue de modules</h2>
            <p className="text-sm text-slate-400 mt-1">Vidéos, textes, ressources et quiz</p>
          </motion.div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all duration-300 ${
                  filter === cat
                    ? "bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] text-white shadow-md shadow-green-200/40"
                    : "bg-white text-slate-500 border border-sky-50 hover:border-sky-200"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          >
            {filtered.map((mod, i) => (
              <ModuleCard key={mod.id} {...mod} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      <section
        id="apprenants"
        ref={(el) => {
          sectionRefs.current.apprenants = el;
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-5">
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm shadow-sky-100/60 border border-sky-50/80"
            >
              <h2 className="text-xl md:text-2xl font-extrabold text-[#1a3a4a] mb-1">Suivi des apprenants</h2>
              <p className="text-sm text-slate-400 mb-5">Progression individuelle et badges</p>
              <div className="overflow-x-auto -mx-1">
                <table className="w-full min-w-[480px]">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-sky-50">
                      <th className="pb-3 font-semibold pl-2">Apprenant</th>
                      <th className="pb-3 font-semibold">Modules</th>
                      <th className="pb-3 font-semibold">Progression</th>
                      <th className="pb-3 font-semibold pr-2">Niveau</th>
                    </tr>
                  </thead>
                  <tbody>
                    {learners.map((l, i) => (
                      <motion.tr
                        key={l.name}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.06 }}
                        className="border-b border-sky-50/60 hover:bg-sky-50/40 transition-colors"
                      >
                        <td className="py-3.5 pl-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                              style={{
                                background: ["#66BB6A", "#87CEFA", "#FFD700", "#4FC3F7", "#81C784", "#66BB6A"][i],
                              }}
                            >
                              {l.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <span className="text-sm font-semibold text-[#1a3a4a]">{l.name}</span>
                          </div>
                        </td>
                        <td className="py-3.5 text-sm text-slate-500">{l.modules}</td>
                        <td className="py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="w-20 sm:w-28 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A]"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${l.progress}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, delay: 0.2 + i * 0.05 }}
                              />
                            </div>
                            <span className="text-xs font-bold text-[#1a3a4a]">{l.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3.5 pr-2">
                          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-600">
                            {l.badge}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
          <div className="lg:col-span-2">
            <ActivityFeed />
          </div>
        </div>
      </section>

      <section
        id="attestations"
        ref={(el) => {
          sectionRefs.current.attestations = el;
          sectionRefs.current.vue = document.getElementById("vue");
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
      >
        <CertificateBanner />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            {
              title: "Multilingue",
              desc: "Interface et contenus en FR, EN, ES, DE avec packs de langues Moodle.",
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              ),
              color: "#87CEFA",
            },
            {
              title: "Quiz automatisés",
              desc: "Correction automatique, feedback immédiat et suivi des scores.",
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              ),
              color: "#66BB6A",
            },
            {
              title: "Conformité RGPD",
              desc: "Hébergement européen, consentement, sauvegardes et accessibilité WCAG.",
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ),
              color: "#FFD700",
            },
          ].map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-white p-5 shadow-sm shadow-sky-100/60 border border-sky-50/80 group"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                style={{ background: `${feat.color}22`, color: feat.color === "#FFD700" ? "#b8860b" : feat.color }}
              >
                {feat.icon}
              </div>
              <h4 className="text-sm font-bold text-[#1a3a4a] mb-1">{feat.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div id="footer">
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
