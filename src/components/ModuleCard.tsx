import React from "react";
import { motion } from "framer-motion";

interface ModuleCardProps {
  title: string;
  category: string;
  duration: string;
  progress: number;
  learners: number;
  lang: string[];
  image: string;
  type: string;
  index: number;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  category,
  duration,
  progress,
  learners,
  lang,
  image,
  type,
  index,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group rounded-2xl bg-white overflow-hidden shadow-sm shadow-sky-100/50 border border-sky-50/80 hover:shadow-xl hover:shadow-sky-100/80 transition-shadow duration-400"
    >
      <div className="relative h-40 sm:h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a4a]/70 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[#1a3a4a] backdrop-blur-sm">
          {category}
        </span>
        <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white/90">
          {type}
        </span>
        <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] font-medium text-white/90">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {duration}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <h3 className="text-sm sm:text-base font-bold text-[#1a3a4a] leading-snug mb-3 line-clamp-2 group-hover:text-[#66BB6A] transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] text-slate-400">{learners.toLocaleString("fr-FR")} apprenants</span>
          <span className="text-[11px] font-bold" style={{ color: progress === 100 ? "#66BB6A" : "#87CEFA" }}>
            {progress}%
          </span>
        </div>

        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden mb-3">
          <motion.div
            className="h-full rounded-full"
            style={{
              background:
                progress === 100
                  ? "linear-gradient(90deg, #66BB6A, #81C784)"
                  : "linear-gradient(90deg, #87CEFA, #66BB6A)",
            }}
            initial={{ width: 0 }}
            whileInView={{ width: `${progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 + index * 0.08, ease: "easeOut" }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {lang.map((l) => (
              <span
                key={l}
                className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-600"
              >
                {l}
              </span>
            ))}
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[11px] font-semibold text-[#66BB6A] hover:text-[#1a3a4a] transition-colors flex items-center gap-1"
          >
            Voir le module
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};

export default ModuleCard;
