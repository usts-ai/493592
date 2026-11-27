import React from "react";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  const socials = [
    {
      label: "LinkedIn",
      path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
    },
    {
      label: "Twitter",
      path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
    },
    {
      label: "YouTube",
      path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z",
    },
  ];

  const links = [
    { title: "Plateforme", items: ["Catalogue", "Inscription", "Progression", "Attestations"] },
    { title: "Administration", items: ["Gestion des cours", "Utilisateurs", "Quiz", "Rapports"] },
    { title: "Conformité", items: ["RGPD", "Accessibilité WCAG", "Hébergement EU", "Mentions légales"] },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-br from-[#1a3a4a] via-[#1e4a5c] to-[#2a5a4a]">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#87CEFA] blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#66BB6A] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-[#FFD700] blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2.5 mb-4"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                Forma<span className="text-[#FFD700]">LMS</span>
              </span>
            </motion.div>
            <p className="text-sky-100/70 text-sm leading-relaxed max-w-sm mb-6">
              Plateforme de formation en ligne ouverte, multilingue et conforme RGPD.
              Modules courts, quiz automatisés et attestations certifiantes.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#footer"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-[#87CEFA] hover:to-[#66BB6A] flex items-center justify-center transition-colors group"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-100 group-hover:text-white">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {links.map((col, ci) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
            >
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#footer"
                      className="text-sky-100/60 text-sm hover:text-[#FFD700] transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#FFD700] transition-all duration-300" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sky-100/40 text-xs text-center sm:text-left">
            © 2026 FormaLMS — Hébergement européen · Conformité RGPD · Accessibilité WCAG
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-sky-100/40">
            <a href="#footer" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#footer" className="hover:text-white transition-colors">CGU</a>
            <a href="#footer" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
