"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { useState } from "react";
import { Send, Clock, CheckCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { t, tr } from "@/lib/translations";

export default function ContactPage() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", business: "", message: "", budget: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">

        <section className="max-w-4xl mx-auto px-6 py-16 text-center">
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            {tr(t.contact.label, lang)}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
            {tr(t.contact.title, lang)}
          </h1>
          <p className="text-[var(--muted)] max-w-lg mx-auto">
            {tr(t.contact.sub, lang)}
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-5 gap-8">

          {/* Info panel */}
          <div className="md:col-span-2 space-y-5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent)]/15 flex items-center justify-center text-[var(--accent)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <h3 className="text-white font-semibold text-sm">Instagram</h3>
              </div>
              <a
                href="https://www.instagram.com/netalaz_"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] hover:text-white text-sm transition-colors"
              >
                @netalaz_
              </a>
              <p className="text-[var(--muted)] text-xs mt-1">{tr(t.contact.replyTime, lang)}</p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent)]/15 flex items-center justify-center text-[var(--accent)]">
                  <Clock size={16} />
                </div>
                <h3 className="text-white font-semibold text-sm">{tr(t.contact.nextSteps, lang)}</h3>
              </div>
              <ol className="space-y-2 text-[var(--muted)] text-sm">
                {[t.contact.step1, t.contact.step2, t.contact.step3, t.contact.step4].map((s, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[var(--accent)] font-bold">{i + 1}.</span>
                    {tr(s, lang)}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-5 py-4">
              <p className="text-emerald-300 text-sm font-semibold mb-1">{tr(t.contact.foundingTitle, lang)}</p>
              <p className="text-emerald-200/70 text-xs leading-relaxed">{tr(t.contact.foundingDesc, lang)}</p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h3 className="text-white text-xl font-bold mb-2">{tr(t.contact.successTitle, lang)}</h3>
                <p className="text-[var(--muted)] text-sm max-w-xs">{tr(t.contact.successSub, lang)}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-1.5">
                      {tr(t.contact.fieldName, lang)} <span className="text-red-400">*</span>
                    </label>
                    <input type="text" name="name" required value={form.name} onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-1.5">
                      {tr(t.contact.fieldEmail, lang)} <span className="text-red-400">*</span>
                    </label>
                    <input type="email" name="email" required value={form.email} onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[var(--muted)] mb-1.5">{tr(t.contact.fieldBusiness, lang)}</label>
                  <input type="text" name="business" value={form.business} onChange={handleChange}
                    placeholder={lang === "en" ? "Your Clinic / Agency / Store" : "Votre Clinique / Agence / Boutique"}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
                </div>

                <div>
                  <label className="block text-sm text-[var(--muted)] mb-1.5">{tr(t.contact.fieldBudget, lang)}</label>
                  <select name="budget" value={form.budget} onChange={handleChange}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[var(--accent)] transition-colors">
                    <option value="" className="bg-[var(--surface)]">{lang === "en" ? "Select a range" : "Sélectionnez une fourchette"}</option>
                    <option value="starter" className="bg-[var(--surface)]">{tr(t.contact.budgetOpt1, lang)}</option>
                    <option value="pro" className="bg-[var(--surface)]">{tr(t.contact.budgetOpt2, lang)}</option>
                    <option value="custom" className="bg-[var(--surface)]">{tr(t.contact.budgetOpt3, lang)}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[var(--muted)] mb-1.5">
                    {tr(t.contact.fieldMsg, lang)} <span className="text-red-400">*</span>
                  </label>
                  <textarea name="message" required value={form.message} onChange={handleChange} rows={4}
                    placeholder={tr(t.contact.fieldMsgPlaceholder, lang)}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none" />
                </div>

                <button type="submit" disabled={status === "sending"}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-semibold transition-all disabled:opacity-60 hover:shadow-[0_0_20px_rgba(108,99,255,0.4)]">
                  {status === "sending" ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{tr(t.contact.sending, lang)}</>
                  ) : (
                    <>{tr(t.contact.send, lang)} <Send size={15} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>

      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
