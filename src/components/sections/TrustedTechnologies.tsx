"use client";

import { motion } from "framer-motion";

const techList = [
  { name: "Microsoft" },
  { name: "AWS" },
  { name: "Google Cloud" },
  { name: "Azure" },
  { name: "Laravel" },
  { name: "React" },
  { name: "React Native" },
  { name: "Node.js" },
  { name: "Docker" },
  { name: "Kubernetes" },
  { name: "MySQL" },
  { name: "PostgreSQL" },
];

const icons: Record<string, string> = {
  Microsoft: "MS",
  AWS: "AWS",
  "Google Cloud": "GCP",
  Azure: "Az",
  Laravel: "L",
  React: "⚛",
  "React Native": "RN",
  "Node.js": "N",
  Docker: "D",
  Kubernetes: "K",
  MySQL: "My",
  PostgreSQL: "Pg",
};

const colors: Record<string, string> = {
  Microsoft: "#00a4ef",
  AWS: "#FF9900",
  "Google Cloud": "#4285F4",
  Azure: "#0078D4",
  Laravel: "#FF2D20",
  React: "#61DAFB",
  "React Native": "#61DAFB",
  "Node.js": "#539E43",
  Docker: "#2496ED",
  Kubernetes: "#326CE5",
  MySQL: "#4479A1",
  PostgreSQL: "#336791",
};

function TechBadge({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 px-6 py-4 glass-card rounded-xl flex-shrink-0 border border-white/5 hover:border-blue-500/30 transition-all duration-300 cursor-default group">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
        style={{
          background: `${colors[name]}22`,
          color: colors[name],
          fontFamily: "Lexend, sans-serif",
        }}
      >
        {icons[name]}
      </div>
      <span
        className="text-slate-400 font-medium whitespace-nowrap text-sm group-hover:text-slate-200 transition-colors"
        style={{ fontFamily: "Lexend, sans-serif" }}
      >
        {name}
      </span>
    </div>
  );
}

export default function TrustedTechnologies() {
  const doubled = [...techList, ...techList];

  return (
    <section className="py-24 border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#03081A] via-transparent to-[#03081A] z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-slate-500 text-sm font-medium"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          Technologies we build with
        </motion.p>
      </div>

      <div className="overflow-hidden">
        <div className="flex gap-4 marquee-track" style={{ width: "max-content" }}>
          {doubled.map((tech, i) => (
            <TechBadge key={`${tech.name}-${i}`} name={tech.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
