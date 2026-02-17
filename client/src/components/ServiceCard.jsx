import React from "react";

export default function ServiceCard({ title, description, icon, delay }) {
  return (
    <div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative group p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden"
    >
      {/* Glow Effect on Hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-[40px] blur opacity-0 group-hover:opacity-20 transition duration-500"></div>

      <div className="relative z-10">
        <div className="w-16 h-16 mb-6 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-black text-white mb-4 tracking-tight">
          {title}
        </h3>
        <p className="text-slate-400 leading-relaxed text-sm md:text-base font-medium">
          {description}
        </p>

        <div className="mt-8 flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest cursor-pointer hover:gap-4 transition-all">
          Learn More <span>→</span>
        </div>
      </div>
    </div>
  );
}
