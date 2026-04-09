"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import Link from "next/link";
import { CheckCircle, ArrowRight, Zap, Star, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { t, tr } from "@/lib/translations";

export default function ServicesPage() {
  const { lang } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">

        {/* Header */}
        <section className="max-w-4xl mx-auto px-6 py-16 text-center">
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            {tr(t.services.label, lang)}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5">
            {tr(t.services.title, lang)}
          </h1>
          <p className="text-[var(--muted)] text-lg max-w-xl mx-auto">
            {tr(t.services.sub, lang)}
          </p>
        </section>

        {/* Package cards */}
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Starter */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
              <div className="mb-6">
                <p className="text-sm text-[var(--muted)] uppercase tracking-wider mb-1">{tr(t.services.starterName, lang)}</p>
                <h2 className="text-2xl font-bold text-white mb-3">{tr(t.services.starterTitle, lang)}</h2>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{tr(t.services.starterDesc, lang)}</p>
              </div>
              <Link href="/contact" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white font-medium transition-all mb-6">
                {tr(t.services.getQuote, lang)} <ArrowRight size={15} />
              </Link>
              <ul className="space-y-3">
                {t.starterFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[var(--foreground)]">
                    <CheckCircle size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    {tr(f, lang)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border border-[var(--accent)]/50 bg-gradient-to-b from-[var(--accent)]/10 to-[var(--surface)] p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--accent)] text-white text-xs font-semibold">
                  <Star size={11} /> {tr(t.services.mostPopular, lang)}
                </span>
              </div>
              <div className="mb-6">
                <p className="text-sm text-[var(--muted)] uppercase tracking-wider mb-1">{tr(t.services.proName, lang)}</p>
                <h2 className="text-2xl font-bold text-white mb-3">{tr(t.services.proTitle, lang)}</h2>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{tr(t.services.proDesc, lang)}</p>
              </div>
              <Link href="/contact" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-medium transition-all hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] mb-6">
                {tr(t.services.getQuote, lang)} <ArrowRight size={15} />
              </Link>
              <ul className="space-y-3">
                {t.proFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[var(--foreground)]">
                    <CheckCircle size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    {tr(f, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quote note */}
          <div className="mt-8 rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-6 py-4 flex items-start gap-3">
            <MessageSquare size={16} className="text-[var(--accent)] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--foreground)]/80">
              <strong className="text-white">{lang === "en" ? "Pricing is custom to your project." : "Le tarif est personnalisé selon votre projet."}</strong>{" "}
              {tr(t.services.quoteNote, lang).replace(lang === "en" ? "Pricing is custom to your project. " : "Le tarif est personnalisé selon votre projet. ", "")}
            </p>
          </div>
        </section>

        {/* Add-ons */}
        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">{tr(t.services.addonsTitle, lang)}</h2>
            <p className="text-[var(--muted)] text-sm mb-8">{tr(t.services.addonsSub, lang)}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.addons.map((a, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl border border-[var(--border)] px-5 py-4">
                  <Zap size={14} className="text-[var(--accent)] flex-shrink-0" />
                  <span className="text-[var(--foreground)] text-sm">{tr(a, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">{tr(t.services.faqTitle, lang)}</h2>
          <div className="space-y-5">
            {t.faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h3 className="text-white font-semibold text-sm mb-2">{tr(faq.q, lang)}</h3>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{tr(faq.a, lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-3">{tr(t.services.notSure, lang)}</h2>
            <p className="text-[var(--muted)] mb-6">{tr(t.services.notSureSub, lang)}</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-semibold transition-all">
              {tr(t.services.bookCall, lang)} <ArrowRight size={15} />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
