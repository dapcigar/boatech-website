"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const contactInfo = [
  { icon: Mail, label: "Email", value: "info@boatech.co.uk", href: "mailto:info@boatech.co.uk" },
  { icon: Phone, label: "Phone", value: "+44 (0)20 XXXX XXXX", href: "tel:+44020XXXXXXXX" },
  { icon: MapPin, label: "Location", value: "London, United Kingdom", href: null },
];

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.message.trim()) errors.message = "Message is required";
  else if (data.message.trim().length < 20) errors.message = "Message must be at least 20 characters";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "", company: "", email: "", phone: "", message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus("loading");
    // Simulate form submission
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("success");
    setForm({ name: "", company: "", email: "", phone: "", message: "" });
  };

  const inputClass = (field?: string) =>
    `w-full bg-white/5 border rounded-xl px-4 py-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 transition-all duration-200 text-sm ${
      field
        ? "border-red-500/50 focus:ring-red-500/50"
        : "border-white/10 focus:ring-blue-500/50 focus:border-blue-500/40"
    }`;

  return (
    <section id="contact" className="py-36 relative">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-heading"
          >
            Get in touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 mt-4 max-w-xl mx-auto"
          >
            Tell us about your project. Our team responds within 2 hours during UK business hours.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card rounded-2xl p-10 border border-white/5 mb-6">
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "Lexend, sans-serif" }}>
                BOA TECH LIMITED
              </h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                UK-based technology consultancy building software, cloud platforms, and
                security systems. Our team is ready to discuss your project.
              </p>

              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-600/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5 font-medium" style={{ fontFamily: "Lexend, sans-serif" }}>{label}</p>
                      {href ? (
                        <a href={href} className="text-slate-200 hover:text-blue-400 transition-colors text-sm">
                          {value}
                        </a>
                      ) : (
                        <p className="text-slate-200 text-sm">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Response time badge */}
            <div className="glass-card rounded-xl p-4 border border-emerald-900/30 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0 shadow-[0_0_8px_#10b981]" />
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-emerald-400" style={{ fontFamily: "Lexend, sans-serif" }}>Typically respond within 2 hours</span>
                {" "}during UK business hours
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass-card rounded-2xl p-10 border border-white/5">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "Lexend, sans-serif" }}>Message Sent!</h3>
                  <p className="text-slate-400">
                    Thank you for getting in touch. Our team will respond within 2 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 btn-secondary text-sm px-6 py-2.5"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5" style={{ fontFamily: "Lexend, sans-serif" }}>
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className={inputClass(errors.name)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5" style={{ fontFamily: "Lexend, sans-serif" }}>
                        Company
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your Company Ltd"
                        className={inputClass()}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5" style={{ fontFamily: "Lexend, sans-serif" }}>
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.co.uk"
                        className={inputClass(errors.email)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5" style={{ fontFamily: "Lexend, sans-serif" }}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+44 (0)20 XXXX XXXX"
                        className={inputClass()}
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" style={{ fontFamily: "Lexend, sans-serif" }}>
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your project, goals, and timeline..."
                      className={`${inputClass(errors.message)} resize-none`}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full flex items-center justify-center gap-2 relative z-10 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-xs text-slate-600 text-center mt-3">
                    By submitting this form you agree to our Privacy Policy.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
