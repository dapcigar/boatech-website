"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Globe, Smartphone, Building2, BarChart3, GitBranch } from "lucide-react";

const solutions = [
  {
    icon: Globe,
    title: "Digital Transformation",
    description: "End-to-end digital transformation programmes that modernise your operations, culture, and technology stack.",
    tags: ["Strategy", "Execution", "Change Management"],
    accent: "#3B82F6",
  },
  {
    icon: Zap,
    title: "SaaS Development",
    description: "Build scalable, multi-tenant SaaS platforms from concept to launch, with subscription billing, analytics, and CI/CD pipelines.",
    tags: ["Multi-tenant", "Billing", "Analytics"],
    accent: "#8B5CF6",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android, built with React Native for seamless user experiences.",
    tags: ["iOS", "Android", "React Native"],
    accent: "#06B6D4",
  },
  {
    icon: Building2,
    title: "Enterprise Platforms",
    description: "Custom ERP, CRM, and enterprise platforms that integrate with your existing systems and scale with your business.",
    tags: ["ERP", "CRM", "Integration"],
    accent: "#10B981",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform raw data into actionable intelligence with business intelligence dashboards, data pipelines, and predictive analytics.",
    tags: ["BI", "Pipelines", "Predictive"],
    accent: "#F59E0B",
  },
  {
    icon: GitBranch,
    title: "Business Process Automation",
    description: "Automate repetitive workflows, reduce manual effort, and eliminate errors with intelligent process automation solutions.",
    tags: ["RPA", "Workflows", "AI Automation"],
    accent: "#EF4444",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-36 bg-[#060D20] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading max-w-2xl mx-auto"
          >
            Solutions That Deliver
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, i) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group relative"
              >
                <div
                  className="glass-card rounded-2xl p-10 border border-white/5 h-full transition-all duration-300 cursor-default overflow-hidden"
                  style={{
                    ["--accent" as string]: solution.accent,
                  }}
                >
                  {/* Glow on hover */}
                  <div
                    className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${solution.accent}, transparent)` }}
                  />

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105"
                    style={{ background: `${solution.accent}18`, border: `1px solid ${solution.accent}30` }}
                  >
                    <Icon size={26} style={{ color: solution.accent }} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "Lexend, sans-serif" }}>
                    {solution.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm mb-6">
                    {solution.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {solution.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{
                          background: `${solution.accent}15`,
                          color: solution.accent,
                          border: `1px solid ${solution.accent}30`,
                          fontFamily: "Lexend, sans-serif",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="flex items-center gap-2 text-sm font-medium transition-all duration-200 cursor-pointer opacity-70 group-hover:opacity-100"
                    style={{ color: solution.accent, fontFamily: "Lexend, sans-serif" }}
                  >
                    Discuss This Solution <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
