"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, TrendingUp, ShoppingBag, GraduationCap, Truck, Landmark, Factory, Hotel } from "lucide-react";

const industries = [
  {
    icon: Heart,
    name: "Healthcare",
    description: "Secure patient portals, electronic health records, telemedicine platforms, and GDPR-compliant clinical systems.",
    tags: ["EHR Systems", "Telemedicine", "GDPR Compliant", "Patient Portals"],
    color: "#EF4444",
  },
  {
    icon: TrendingUp,
    name: "Finance",
    description: "Fintech platforms, payment processing, FCA-compliant systems, risk management tools, and real-time analytics.",
    tags: ["Fintech", "FCA Compliant", "Payments", "Risk Management"],
    color: "#10B981",
  },
  {
    icon: ShoppingBag,
    name: "Retail",
    description: "E-commerce platforms, inventory management, omnichannel solutions, and AI-driven personalisation engines.",
    tags: ["E-commerce", "Omnichannel", "AI Personalisation", "Inventory"],
    color: "#F59E0B",
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "Learning management systems, virtual classrooms, student portals, and EdTech platforms for modern learning.",
    tags: ["LMS", "EdTech", "Virtual Classrooms", "Analytics"],
    color: "#3B82F6",
  },
  {
    icon: Truck,
    name: "Logistics",
    description: "Real-time tracking, route optimisation, warehouse management, and supply chain visibility solutions.",
    tags: ["Tracking", "Route Optimisation", "WMS", "Supply Chain"],
    color: "#8B5CF6",
  },
  {
    icon: Landmark,
    name: "Government",
    description: "Secure citizen-facing portals, public service digitisation, compliance frameworks, and data governance tools.",
    tags: ["GDS Standards", "Citizen Portals", "Security", "Compliance"],
    color: "#06B6D4",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description: "IoT-connected production systems, predictive maintenance, digital twins, and smart factory automation.",
    tags: ["IoT", "Predictive Maintenance", "Digital Twins", "Automation"],
    color: "#F97316",
  },
  {
    icon: Hotel,
    name: "Hospitality",
    description: "Booking engines, property management systems, loyalty platforms, and guest experience applications.",
    tags: ["Booking Systems", "PMS", "Loyalty", "Guest Experience"],
    color: "#EC4899",
  },
];

export default function Industries() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(0);

  const active = selected !== null ? selected : hovered;
  const activeIndustry = active !== null ? industries[active] : null;

  return (
    <section id="industries" className="py-36 relative">
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading max-w-2xl mx-auto"
          >
            Eight Sectors. Proven Delivery.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 text-sm mt-4"
          >
            Select an industry to explore our capabilities
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
            {industries.map((industry, i) => {
              const Icon = industry.icon;
              const isActive = active === i;
              return (
                <motion.button
                  key={industry.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setSelected(selected === i ? null : i)}
                  className={`relative glass-card rounded-xl p-5 border transition-all duration-300 text-left cursor-pointer group ${
                    isActive
                      ? "border-opacity-60 shadow-lg"
                      : "border-white/5 hover:border-white/15"
                  }`}
                  style={isActive ? { borderColor: `${industry.color}60`, boxShadow: `0 0 30px ${industry.color}15` } : {}}
                  aria-label={industry.name}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: `${industry.color}15` }}
                  >
                    <Icon size={20} style={{ color: industry.color }} />
                  </div>
                  <p className="text-sm font-semibold text-slate-200" style={{ fontFamily: "Lexend, sans-serif" }}>
                    {industry.name}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              {activeIndustry ? (
                <motion.div
                  key={activeIndustry.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-2xl p-10 border h-full"
                  style={{ borderColor: `${activeIndustry.color}30` }}
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${activeIndustry.color}18` }}
                  >
                    {(() => {
                      const Icon = activeIndustry.icon;
                      return <Icon size={28} style={{ color: activeIndustry.color }} />;
                    })()}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "Lexend, sans-serif" }}>
                    {activeIndustry.name}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-6">
                    {activeIndustry.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {activeIndustry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1.5 rounded-full font-medium"
                        style={{
                          background: `${activeIndustry.color}15`,
                          color: activeIndustry.color,
                          border: `1px solid ${activeIndustry.color}30`,
                          fontFamily: "Lexend, sans-serif",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm font-medium flex items-center gap-2 transition-opacity cursor-pointer hover:opacity-80"
                    style={{ color: activeIndustry.color, fontFamily: "Lexend, sans-serif" }}
                  >
                    Discuss your {activeIndustry.name.toLowerCase()} project →
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card rounded-2xl p-10 border border-white/5 h-full flex items-center justify-center"
                >
                  <p className="text-slate-500 text-center">Select an industry to explore our expertise</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
