"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Map, PenTool, Code2, TestTube, Rocket, HeadphonesIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discovery",
    description: "We dive deep into your business, goals, and challenges through stakeholder interviews, workshops, and technical audits.",
    color: "#3B82F6",
  },
  {
    icon: Map,
    step: "02",
    title: "Strategy",
    description: "We craft a clear roadmap with defined milestones, technology choices, resource planning, and success metrics.",
    color: "#8B5CF6",
  },
  {
    icon: PenTool,
    step: "03",
    title: "Design",
    description: "UX/UI design, system architecture, and prototyping — validated with your stakeholders before development begins.",
    color: "#06B6D4",
  },
  {
    icon: Code2,
    step: "04",
    title: "Development",
    description: "Agile sprints with weekly demos, code reviews, and continuous integration ensure quality at every step.",
    color: "#10B981",
  },
  {
    icon: TestTube,
    step: "05",
    title: "Testing",
    description: "Rigorous QA including automated testing, security testing, performance testing, and user acceptance testing.",
    color: "#F59E0B",
  },
  {
    icon: Rocket,
    step: "06",
    title: "Deployment",
    description: "Zero-downtime production deployments with monitoring, rollback capability, and full documentation.",
    color: "#EF4444",
  },
  {
    icon: HeadphonesIcon,
    step: "07",
    title: "Support",
    description: "Ongoing maintenance, performance monitoring, feature enhancements, and 24/7 support to keep you running.",
    color: "#EC4899",
  },
];

function TimelineStep({
  step,
  index,
  isLast,
}: {
  step: typeof steps[0];
  index: number;
  isLast: boolean;
}) {
  const Icon = step.icon;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`flex gap-6 ${index % 2 === 0 ? "flex-row" : "flex-row"} items-start`}
    >
      {/* Icon + line */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg z-10"
          style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}
        >
          <Icon size={22} style={{ color: step.color }} />
        </div>
        {!isLast && (
          <div
            className="w-px flex-1 mt-2 min-h-[60px]"
            style={{ background: `linear-gradient(to bottom, ${step.color}40, transparent)` }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-8 flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span
            className="text-xs font-bold tracking-widest"
            style={{ color: step.color, fontFamily: "Lexend, sans-serif" }}
          >
            STEP {step.step}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "Lexend, sans-serif" }}>
          {step.title}
        </h3>
        <p className="text-slate-400 leading-relaxed">{step.description}</p>
      </div>
    </motion.div>
  );
}

export default function ProcessTimeline() {
  return (
    <section className="py-36 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#03081A] via-[#06101E] to-[#03081A]" />

      <div className="max-w-4xl mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading"
          >
            From brief to live product
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 mt-4 max-w-xl mx-auto"
          >
            Seven steps. Every project follows the same methodology — the rigour scales,
            the stages don&apos;t change.
          </motion.p>
        </div>

        <div className="space-y-0">
          {steps.map((step, i) => (
            <TimelineStep key={step.title} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
