"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RevealBlock, RevealLine } from "@/components/ui/RevealText";
import { siteContent } from "@/lib/siteContent";

const { contact } = siteContent;

type FormData = {
  fullName: string;
  phone: string;
  email: string;
  visitType: string;
  preferredDate: string;
  guests: string;
  message: string;
};

const initialForm: FormData = {
  fullName: "",
  phone: "",
  email: "",
  visitType: "",
  preferredDate: "",
  guests: "",
  message: "",
};

const inputClass =
  "w-full bg-transparent border-b border-cream/15 text-cream font-sans text-sm font-light py-3.5 focus:outline-none focus:border-tan transition-colors duration-300 placeholder:text-cream/20";

const labelClass =
  "block font-sans text-[9px] tracking-[0.38em] uppercase text-tan/70 mb-2.5";

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-charcoal overflow-hidden py-24 lg:py-36">
      {/* Subtle mountain texture */}
      <div
        className="absolute inset-0 opacity-[0.04] bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=40&auto=format&fit=crop')",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20 lg:mb-24">
          <RevealLine delay={0}>
            <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-wine mb-6">
              {contact.eyebrow}
            </p>
          </RevealLine>
          <h2
            className="font-serif text-cream leading-none"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", fontWeight: 600 }}
          >
            <RevealBlock delay={0.1} stagger={0.05} duration={1.1}>
              {contact.headline}
            </RevealBlock>
          </h2>
          <RevealLine delay={0.45}>
            <p className="font-sans text-sm font-light text-cream/40 mt-6 max-w-md leading-relaxed">
              {contact.body}
            </p>
          </RevealLine>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-start">
          {/* ── Form ── */}
          <div className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center border-t border-b border-cream/10"
              >
                <p className="font-serif text-4xl text-cream mb-4 font-light italic">
                  Thank you.
                </p>
                <p className="font-sans text-sm font-light text-cream/40">
                  Your message has been received. We will be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+961 00 000 000"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>Visit Type *</label>
                    <select
                      name="visitType"
                      value={form.visitType}
                      onChange={handleChange}
                      required
                      className={`${inputClass} bg-transparent`}
                    >
                      <option value="" className="bg-charcoal">Select visit type</option>
                      {contact.visitTypes.map((t) => (
                        <option key={t.value} value={t.value} className="bg-charcoal">
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={form.preferredDate}
                      onChange={handleChange}
                      className={`${inputClass} bg-transparent`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Number of Guests</label>
                  <input
                    type="number"
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    min="1"
                    placeholder="e.g. 2"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Any special requests or questions…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full font-sans text-[10px] font-medium tracking-[0.32em] uppercase py-5 bg-wine text-cream hover:bg-wine-dark transition-all duration-500 disabled:opacity-50 mt-2"
                >
                  {loading ? "Sending…" : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>

          {/* ── Contact details ── */}
          <div className="lg:col-span-2 space-y-0 border-t border-cream/10">
            {contact.contactDetails.map((item) => (
              <div key={item.label} className="py-7 border-b border-cream/10">
                <p className="font-sans text-[9px] tracking-[0.38em] uppercase text-tan mb-3">
                  {item.label}
                </p>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="font-serif text-lg text-cream hover:text-tan transition-colors duration-300 font-light"
                >
                  {item.value}
                </a>
                <p className="font-sans text-xs text-cream/30 mt-1.5">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
