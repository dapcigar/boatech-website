"use client";

import { motion } from "framer-motion";
import { Code2, Cloud, Shield, Brain, Lightbulb, Server } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Web and mobile applications built to your specifications — from MVP to enterprise scale, with clean architecture and full handover documentation.",
    accent: "#60A5FA",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "AWS, Azure, and hybrid cloud deployments scoped for your workload. Migration, architecture, and ongoing cost optimisation.",
    accent: "#22D3EE",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Penetration testing, security audits, compliance frameworks (ISO 27001, Cyber Essentials), and 24/7 threat monitoring.",
    accent: "#34D399",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Machine learning pipelines, LLM integrations, computer vision, and predictive analytics embedded into your existing systems.",
    accent: "#A78BFA",
  },
  {
    icon: Lightbulb,
    title: "IT Consultancy",
    description: "Technology strategy, vendor selection, architecture reviews, and digital roadmaps from consultants who've built at scale.",
    accent: "#FBBF24",
  },
  {
    icon: Server,
    title: "Managed IT Services",
    description: "Infrastructure monitoring, incident response, patch management, and support SLAs — so your team can focus elsewhere.",
    accent: "#FB7185",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-36 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-blue-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading max-w-xl"
          >
            What we build
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 mt-4 max-w-lg"
          >
            Six service lines. One team. We scope, build, and support — from initial brief to production.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass-card glass-card-hover flex items-start gap-5 p-8 rounded-xl border border-white/5 cursor-default group"
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                  style={{ background: `${service.accent}15`, border: `1px solid ${service.accent}25` }}
                >
                  <Icon size={20} style={{ color: service.accent }} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-white mb-1.5 leading-snug" style={{ fontFamily: "Lexend, sans-serif" }}>
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
