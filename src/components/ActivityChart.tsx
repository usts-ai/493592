import React from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { weeklyActivity } from "../data/mockData";

const ActivityChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm shadow-sky-100/60 border border-sky-50/80 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <h3 className="text-base md:text-lg font-bold text-[#1a3a4a]">Activité hebdomadaire</h3>
          <p className="text-xs text-slate-400 mt-0.5">Inscriptions, complétions et quiz</p>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <span className="w-2 h-2 rounded-full bg-[#66BB6A]" /> Inscriptions
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <span className="w-2 h-2 rounded-full bg-[#87CEFA]" /> Complétions
          </span>
        </div>
      </div>
      <div className="h-56 sm:h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyActivity} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradInsc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#66BB6A" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#66BB6A" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradComp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#87CEFA" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#87CEFA" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradQuiz" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFD700" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#FFD700" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f8" vertical={false} />
            <XAxis dataKey="jour" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e0f2fe",
                boxShadow: "0 8px 24px rgba(135,206,250,0.15)",
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ display: "none" }} />
            <Area
              type="monotone"
              dataKey="inscriptions"
              name="Inscriptions"
              stroke="#66BB6A"
              strokeWidth={2.5}
              fill="url(#gradInsc)"
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="completions"
              name="Complétions"
              stroke="#87CEFA"
              strokeWidth={2.5}
              fill="url(#gradComp)"
              animationDuration={1800}
            />
            <Area
              type="monotone"
              dataKey="quiz"
              name="Quiz"
              stroke="#FFD700"
              strokeWidth={2}
              fill="url(#gradQuiz)"
              animationDuration={2100}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ActivityChart;
