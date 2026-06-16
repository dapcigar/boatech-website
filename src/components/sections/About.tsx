"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 99, suffix: "%", label: "Satisfaction Rate" },
  { value: 24, suffix: "/7", label: "Support" },
];

const highlights = [
  "Digital transformation strategy & execution",
  "Cloud-native software development",
  "AI-powered business automation",
  "Enterprise-grade cybersecurity",
  "Scalable SaaS & platform engineering",
  "Agile delivery with transparent reporting",
];

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
      gsap.fromTo(
        ref.current,
        { textContent: 0 },
        {
          textContent: value,
          duration: 2,
          ease: "power2.out",
          snap: { textContent: 1 },
          onUpdate() {
            if (ref.current) {
              ref.current.textContent = Math.round(Number(ref.current.textContent)).toString();
            }
          },
        }
      );
    }
  }, [isInView, value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="text-center glass-card rounded-2xl p-8 border border-blue-900/20"
    >
      <div className="text-4xl font-bold mb-1" style={{ fontFamily: "Lexend, sans-serif" }}>
        <span ref={ref} className="gradient-text">0</span>
        <span className="gradient-text">{suffix}</span>
      </div>
      <p className="text-slate-400 text-sm font-medium">{label}</p>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-36 relative">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="section-heading mb-6"
            >
              Built for the{" "}
              <span className="gradient-text">Digital Age</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 leading-relaxed mb-8 text-lg"
            >
              BOA TECH LIMITED is a UK technology consultancy and software development
              company. We design, build, and maintain enterprise systems — cloud
              infrastructure, custom software, AI integrations, cybersecurity frameworks,
              and managed services — for organisations across the UK and internationally.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-slate-400 leading-relaxed mb-10"
            >
              Based in London, United Kingdom, we partner with organisations of all sizes — from
              ambitious startups to established enterprises — to deliver technology solutions
              that create real, measurable business value.
            </motion.p>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-3 text-slate-300"
                >
                  <CheckCircle size={18} className="text-blue-400 flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right: Stats */}
          <div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>

            {/* Visual decorative element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass-card rounded-2xl p-8 border border-blue-900/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-400 text-xl">🇬🇧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1" style={{ fontFamily: "Lexend, sans-serif" }}>
                    UK-Based & Globally Minded
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Headquartered in London, we serve clients across the UK and internationally,
                    providing enterprise-grade technology with the agility of a specialist boutique.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
