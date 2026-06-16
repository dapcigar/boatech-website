"use client";

import { motion } from "framer-motion";
import { Sparkles, Lock, Zap, Layers, Users, MapPin } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Innovation First",
    description: "We evaluate emerging technology on your behalf — bringing in what genuinely fits and filtering out what doesn't.",
    accent: "#3B82F6",
  },
  {
    icon: Lock,
    title: "Security by Default",
    description: "Security controls are part of every architecture decision, not a post-delivery add-on.",
    accent: "#10B981",
  },
  {
    icon: Zap,
    title: "Agile Delivery",
    description: "Weekly demos, visible progress, and no surprises. You see the product take shape before it ships.",
    accent: "#F59E0B",
  },
  {
    icon: Layers,
    title: "Built to Scale",
    description: "Architecture decisions account for 10x growth. No rewrites 18 months in.",
    accent: "#8B5CF6",
  },
  {
    icon: Users,
    title: "Senior-Led Teams",
    description: "No juniors parachuted in. Your project is led by engineers and architects who have solved these problems before.",
    accent: "#EC4899",
  },
  {
    icon: MapPin,
    title: "UK-Based, UK-Regulated",
    description: "London-based team, UK business hours, and direct familiarity with FCA, NHS, GDS, and ICO requirements.",
    accent: "#06B6D4",
  },
];

export default function WhyBoa() {
  return (
    <section id="why" className="py-36 bg-[#060D20] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-purple-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading max-w-2xl mx-auto"
          >
            Why clients choose BOA TECH
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 mt-4 max-w-xl mx-auto"
          >
            Six things that show up in every engagement.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-10 border border-white/5 group cursor-default"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300"
                  style={{ background: `${feature.accent}15`, border: `1px solid ${feature.accent}30` }}
                >
                  <Icon size={22} style={{ color: feature.accent }} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "Lexend, sans-serif" }}>
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 glass-card rounded-2xl p-12 border border-blue-900/30 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-indigo-900/10 to-blue-900/20" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: "Lexend, sans-serif" }}>
              Let&apos;s start a conversation
            </h3>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Tell us about your project. Our team typically responds within 2 hours during UK business hours.
            </p>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary inline-flex items-center gap-2 relative z-10"
            >
              Book a free consultation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
