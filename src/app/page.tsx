"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import Link from "next/link";
import { Bot, CalendarCheck, TrendingUp, Zap, ArrowRight, CheckCircle, MessageSquare, BarChart3, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { t, tr } from "@/lib/translations";

const stats = ["3x", "24/7", "< 5min", "2 weeks"];
const serviceIcons = [Globe, Bot, CalendarCheck, MessageSquare, BarChart3, TrendingUp];
const serviceColors = [
  "from-blue-500/20 to-indigo-500/20",
  "from-violet-500/20 to-purple-500/20",
  "from-emerald-500/20 to-teal-500/20",
  "from-orange-500/20 to-amber-500/20",
  "from-pink-500/20 to-rose-500/20",
  "from-cyan-500/20 to-sky-500/20",
];
const serviceIconColors = [
  "text-blue-400","text-violet-400","text-emerald-400",
  "text-orange-400","text-pink-400","text-cyan-400",
];

export default function Home() {
  const { lang } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="flex-1">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
            <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-purple-500/8 blur-[80px]" />
          </div>

          <div className="relative max-w-5xl mx-auto px-6 text-center pt-32 pb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--muted)] mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {tr(t.home.badge, lang)}
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              {tr(t.home.heroTitle1, lang)}{" "}
              <span className="accent-gradient">{tr(t.home.heroAccent, lang)}</span>
              {" "}{tr(t.home.heroTitle2, lang)}
            </h1>

            <p className="text-lg md:text-xl text-[var(--muted)] max-w-2xl mx-auto mb-10 leading-relaxed">
              {tr(t.home.heroSub, lang)}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-semibold text-base transition-all hover:shadow-[0_0_30px_rgba(108,99,255,0.4)]">
                {tr(t.home.ctaPrimary, lang)} <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-white text-base hover:border-[var(--accent)]/50 transition-all">
                {tr(t.home.ctaSecondary, lang)}
              </Link>
            </div>

            <p className="mt-8 text-sm text-[var(--muted)]">
              <CheckCircle size={14} className="inline mr-1 text-emerald-400" />{tr(t.home.trust1, lang)}
              &nbsp;·&nbsp;
              <CheckCircle size={14} className="inline mr-1 text-emerald-400" />{tr(t.home.trust2, lang)}
              &nbsp;·&nbsp;
              <CheckCircle size={14} className="inline mr-1 text-emerald-400" />{tr(t.home.trust3, lang)}
            </p>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-[var(--border)] bg-[var(--surface)]">
          <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((v, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white mb-1">{v}</p>
                <p className="text-sm text-[var(--muted)]">{tr(t.home.statsLabel[i], lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">{tr(t.home.whatYouGet, lang)}</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{tr(t.home.servicesTitle, lang)}</h2>
            <p className="text-[var(--muted)] max-w-xl mx-auto">{tr(t.home.servicesSub, lang)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.serviceCards.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <div key={i} className={`rounded-2xl border border-[var(--border)] bg-gradient-to-br ${serviceColors[i]} p-6 hover:border-[var(--accent)]/30 transition-colors`}>
                  <div className={`w-10 h-10 rounded-xl bg-[var(--surface)] flex items-center justify-center mb-4 ${serviceIconColors[i]}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{tr(s.title, lang)}</h3>
                  <p className="text-[var(--muted)] text-sm leading-relaxed">{tr(s.desc, lang)}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 text-[var(--accent)] hover:text-[var(--accent-light)] text-sm font-medium transition-colors">
              {tr(t.home.viewPackages, lang)} <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">{tr(t.home.processLabel, lang)}</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{tr(t.home.processTitle, lang)}</h2>
              <p className="text-[var(--muted)] max-w-lg mx-auto">{tr(t.home.processSub, lang)}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.steps.map((s, i) => (
                <div key={i}>
                  <div className="text-6xl font-bold text-[var(--surface-2)] mb-4 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{tr(s.title, lang)}</h3>
                  <p className="text-[var(--muted)] text-sm leading-relaxed">{tr(s.desc, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">{tr(t.home.resultsLabel, lang)}</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{tr(t.home.resultsTitle, lang)}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testimonials.map((tm, i) => (
              <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <p className="text-[var(--foreground)] text-sm leading-relaxed mb-5">&ldquo;{tr(tm.quote, lang)}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${tm.color} flex items-center justify-center text-white text-xs font-bold`}>{tm.initials}</div>
                  <div>
                    <p className="text-white text-sm font-medium">{tm.name}</p>
                    <p className="text-[var(--muted)] text-xs">{tr(tm.role, lang)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <Zap size={20} className="text-[var(--accent)]" />
              <span className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest">{tr(t.home.ctaBannerLabel, lang)}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{tr(t.home.ctaBannerTitle, lang)}</h2>
            <p className="text-[var(--muted)] mb-8 max-w-lg mx-auto">{tr(t.home.ctaBannerSub, lang)}</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-semibold text-base transition-all hover:shadow-[0_0_40px_rgba(108,99,255,0.5)]">
              {tr(t.home.ctaBannerBtn, lang)} <ArrowRight size={16} />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
