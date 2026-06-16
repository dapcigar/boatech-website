"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CTO",
    company: "FinanceFlow Ltd",
    review:
      "BOA TECH transformed our legacy systems into a modern, cloud-native platform in just 6 months. The team's technical depth and communication throughout the project was outstanding. Our processing speed improved by 400%.",
    rating: 5,
    initials: "SM",
    color: "#3B82F6",
  },
  {
    name: "James Okafor",
    role: "CEO",
    company: "MediTrack UK",
    review:
      "Working with BOA TECH on our NHS-integrated patient portal was seamless. They understood the regulatory complexity, delivered on time, and the end result exceeded our expectations. Genuinely impressive team.",
    rating: 5,
    initials: "JO",
    color: "#10B981",
  },
  {
    name: "Priya Sharma",
    role: "Head of Digital",
    company: "RetailEdge PLC",
    review:
      "Our new e-commerce platform built by BOA TECH handled our Black Friday traffic without a single incident — a first for us. The architecture decisions they made early on paid dividends when it mattered most.",
    rating: 5,
    initials: "PS",
    color: "#8B5CF6",
  },
  {
    name: "David Chen",
    role: "Director of Operations",
    company: "LogiChain Solutions",
    review:
      "The supply chain visibility platform BOA TECH developed gave us real-time insight across 15 countries. The mobile app alone saved our logistics team 8 hours a week. Fantastic ROI from day one.",
    rating: 5,
    initials: "DC",
    color: "#F59E0B",
  },
  {
    name: "Emma Thornton",
    role: "VP Technology",
    company: "EduFirst Academy",
    review:
      "BOA TECH built our LMS from scratch and it now serves 50,000 students. The attention to UX detail, performance, and scalability shows what a truly expert team looks like. We're already planning phase two.",
    rating: 5,
    initials: "ET",
    color: "#EC4899",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className="py-36 bg-[#060D20] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-900/10 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading"
          >
            What clients say
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={{
                enter: (dir: number) => ({ x: dir * 80, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (dir: number) => ({ x: -dir * 80, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-2xl p-12 border border-white/5"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl text-slate-200 leading-relaxed mb-8 italic">
                &ldquo;{t.review}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)`, fontFamily: "Lexend, sans-serif" }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-white" style={{ fontFamily: "Lexend, sans-serif" }}>{t.name}</p>
                  <p className="text-slate-400 text-sm">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    i === current ? "w-8 h-2 bg-blue-500" : "w-2 h-2 bg-slate-600 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full glass-card border border-white/10 hover:border-blue-500/40 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full glass-card border border-white/10 hover:border-blue-500/40 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
