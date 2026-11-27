import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface StatCardProps {
  label: string;
  value: number;
  suffix: string;
  trend: string;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  suffix,
  trend,
  color,
  delay = 0,
}) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString("fr-FR"));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.6,
      delay: delay + 0.3,
      ease: [0.22, 1, 0.36, 1],
    });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [count, value, delay, rounded]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="relative group rounded-2xl bg-white p-5 md:p-6 shadow-sm shadow-sky-100/60 border border-sky-50/80 overflow-hidden cursor-default"
    >
      <div
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full opacity-20 group-hover:opacity-35 transition-opacity duration-500 blur-2xl"
        style={{ background: color }}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs md:text-sm font-medium text-slate-500">{label}</span>
          <span
            className="text-[11px] font-bold px-2 py-0.5 rounded-full"
            style={{ background: `${color}22`, color }}
          >
            {trend}
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#1a3a4a]">
            {display}
          </span>
          {suffix && (
            <span className="text-lg font-bold" style={{ color }}>
              {suffix}
            </span>
          )}
        </div>
        <div className="mt-3 h-1 rounded-full bg-slate-100 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            initial={{ width: 0 }}
            animate={{ width: "72%" }}
            transition={{ duration: 1.2, delay: delay + 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
