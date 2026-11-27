import React from "react";
import { motion } from "framer-motion";
import { recentActivity } from "../data/mockData";

const avatarColors = ["#66BB6A", "#87CEFA", "#FFD700", "#4FC3F7", "#81C784"];

const ActivityFeed: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm shadow-sky-100/60 border border-sky-50/80 h-full"
    >
      <h3 className="text-base md:text-lg font-bold text-[#1a3a4a] mb-1">Activité récente</h3>
      <p className="text-xs text-slate-400 mb-5">Dernières actions des apprenants</p>
      <ul className="space-y-3">
        {recentActivity.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ x: 4 }}
            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50/70 transition-colors cursor-default"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0 shadow-sm"
              style={{ background: avatarColors[i % avatarColors.length] }}
            >
              {item.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-[#1a3a4a] leading-snug">
                <span className="font-semibold">{item.user}</span>{" "}
                <span className="text-slate-500">{item.action}</span>{" "}
                <span className="font-medium text-[#66BB6A]">{item.target}</span>
              </p>
              <span className="text-[11px] text-slate-400 mt-0.5 block">{item.time}</span>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ActivityFeed;
