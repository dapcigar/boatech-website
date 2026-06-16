"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

const quickLinks = ["Home", "About", "Services", "Solutions", "Industries", "Why BOA TECH", "Contact"];
const services = [
  "Custom Software",
  "Cloud Solutions",
  "Cybersecurity",
  "Artificial Intelligence",
  "IT Consultancy",
  "Managed IT Services",
];

const socials = [
  { label: "in", title: "LinkedIn", href: "#" },
  { label: "𝕏", title: "X (Twitter)", href: "#" },
  { label: "gh", title: "GitHub", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 bg-[#02060F] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10">
                <Image src="/logo.png" alt="BOA TECH LIMITED" fill className="object-contain" />
              </div>
              <span className="font-bold text-white text-lg" style={{ fontFamily: "Lexend, sans-serif" }}>BOA TECH</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              UK-based technology consultancy. We build software, cloud infrastructure,
              and security systems for organisations across the UK and internationally.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@boatech.co.uk" className="flex items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors text-sm">
                <Mail size={14} />
                info@boatech.co.uk
              </a>
              <a href="tel:+44020XXXXXXXX" className="flex items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors text-sm">
                <Phone size={14} />
                +44 (0)20 XXXX XXXX
              </a>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPin size={14} />
                London, United Kingdom
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm" style={{ fontFamily: "Lexend, sans-serif" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(`#${link.toLowerCase().replace(/\s+/g, "-").replace("why-boa-tech", "why")}`)}
                    className="text-slate-500 hover:text-blue-400 transition-colors text-sm cursor-pointer"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm" style={{ fontFamily: "Lexend, sans-serif" }}>
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollTo("#services")}
                    className="text-slate-500 hover:text-blue-400 transition-colors text-sm cursor-pointer text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm" style={{ fontFamily: "Lexend, sans-serif" }}>
              Stay Updated
            </h4>
            <p className="text-slate-500 text-sm mb-4 leading-relaxed">
              Technology insights and company news delivered to your inbox.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-xl p-4 border border-emerald-900/30 text-sm text-emerald-400 font-medium"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                ✓ You&apos;re subscribed!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50 text-sm transition-all duration-200"
                  aria-label="Email for newsletter"
                />
                <button
                  type="submit"
                  className="w-11 h-11 rounded-xl bg-blue-600 hover:bg-blue-500 flex items-center justify-center flex-shrink-0 transition-colors duration-200 cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send size={16} className="text-white" />
                </button>
              </form>
            )}

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ label, title, href }) => (
                <a
                  key={title}
                  href={href}
                  aria-label={title}
                  title={title}
                  className="w-9 h-9 rounded-xl glass-card border border-white/5 hover:border-blue-500/30 flex items-center justify-center text-slate-500 hover:text-blue-400 transition-all duration-200 text-xs font-bold"
                  style={{ fontFamily: "Lexend, sans-serif" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} BOA TECH LIMITED. All Rights Reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</button>
            <button className="hover:text-slate-400 transition-colors cursor-pointer">Terms of Service</button>
            <button className="hover:text-slate-400 transition-colors cursor-pointer">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
