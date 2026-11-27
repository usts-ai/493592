import React from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { categoryDistribution } from "../data/mockData";

const CategoryChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm shadow-sky-100/60 border border-sky-50/80 h-full"
    >
      <h3 className="text-base md:text-lg font-bold text-[#1a3a4a] mb-1">Répartition par catégorie</h3>
      <p className="text-xs text-slate-400 mb-4">Distribution des modules actifs</p>
      <div className="h-48 sm:h-52 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryDistribution}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="85%"
              paddingAngle={4}
              dataKey="value"
              animationDuration={1400}
              animationBegin={200}
            >
              {categoryDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`${value ?? 0}%`, "Part"]}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e0f2fe",
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <span className="block text-2xl font-extrabold text-[#1a3a4a]">48</span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400">modules</span>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {categoryDistribution.map((cat) => (
          <div key={cat.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cat.color }} />
            <span className="text-[11px] text-slate-500 truncate">{cat.name}</span>
            <span className="text-[11px] font-semibold text-[#1a3a4a] ml-auto">{cat.value}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default CategoryChart;
