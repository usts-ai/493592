import React from "react";
import { motion } from "framer-motion";

const CertificateBanner: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80"
          alt="Formation en ligne"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a4a]/95 via-[#1a3a4a]/80 to-[#66BB6A]/60" />
      </div>

      <div className="relative px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FFD700]/20 text-[#FFD700] mb-3"
          >
            Attestations automatiques
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight mb-2"
          >
            1 923 attestations délivrées ce trimestre
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-sky-100/70 leading-relaxed"
          >
            Génération automatique à la fin de chaque parcours, export PDF et
            suivi de conformité RGPD intégrés.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="flex flex-col sm:flex-row gap-3 shrink-0"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFC107] text-[#1a3a4a] text-sm font-bold shadow-lg shadow-yellow-500/20"
          >
            Générer un rapport
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
          >
            Voir les attestations
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CertificateBanner;
