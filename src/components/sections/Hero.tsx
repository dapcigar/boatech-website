"use client";

import { useEffect, useRef, Fragment } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";

const ParticleSphere = dynamic(() => import("@/components/3d/ParticleSphere"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll(".word");
      tl.fromTo(
        words,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
      );
    }
    if (subRef.current) {
      tl.fromTo(
        subRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );
    }
    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.4"
      );
    }
  }, []);

  const headlineWords = ["Transforming", "Businesses", "Through", "Innovative", "Technology"];

  return (
    <section
      id="home"
      className="relative min-h-dvh flex items-center overflow-hidden grid-bg"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#03081A] via-[#060D20] to-[#03081A] z-0" />
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px] z-0" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[100px] z-0" />

      {/* Logo watermark */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        <Image
          src="/logo.png"
          alt=""
          width={600}
          height={600}
          className="opacity-[0.02] select-none"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 pt-36 pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
              <span className="text-blue-300 text-sm font-medium" style={{ fontFamily: "Lexend, sans-serif" }}>UK-Based Technology Consultancy</span>
            </motion.div>

            <h1
              ref={headlineRef}
              className="section-heading mb-6"
              style={{ lineHeight: 1.1 }}
            >
              {headlineWords.map((word, i) => (
                <Fragment key={i}>
                  {i > 0 && ' '}
                  <span className="inline-block overflow-hidden align-bottom">
                    <span className="word inline-block">{word}</span>
                  </span>
                </Fragment>
              ))}
            </h1>

            <p
              ref={subRef}
              className="text-lg text-slate-400 leading-relaxed mb-10 max-w-xl"
            >
              BOA TECH LIMITED builds software, cloud infrastructure, and AI systems for
              UK organisations — from initial scope through to production support and
              ongoing maintenance.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary flex items-center gap-2 relative z-10"
              >
                Get Started
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-secondary flex items-center gap-2"
              >
                Explore Services
              </button>
            </div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-14 flex flex-wrap gap-6 text-sm text-slate-500"
            >
              {["100+ Projects", "50+ Clients", "99% Satisfaction", "24/7 Support"].map((stat) => (
                <div key={stat} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {stat}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[500px] lg:h-[620px]"
          >
            <ParticleSphere />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 z-10"
      >
        <span className="text-xs font-medium tracking-widest uppercase" style={{ fontFamily: "Lexend, sans-serif" }}>Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
