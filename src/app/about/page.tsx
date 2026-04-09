"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import Link from "next/link";
import { ArrowRight, Code2, Brain, Rocket, Target } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { t, tr } from "@/lib/translations";

const valueIcons = [Target, Brain, Code2, Rocket];

const stack = [
  { name: "Next.js",          category: { en: "Frontend",   fr: "Interface" } },
  { name: "Tailwind CSS",     category: { en: "Styling",    fr: "Style" } },
  { name: "Claude AI",        category: { en: "AI Engine",  fr: "Moteur IA" } },
  { name: "Vercel",           category: { en: "Hosting",    fr: "Hébergement" } },
  { name: "Make (Integromat)",category: { en: "Automation", fr: "Automatisation" } },
  { name: "GoHighLevel",      category: { en: "CRM",        fr: "CRM" } },
];

export default function AboutPage() {
  const { lang } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">

        <section className="max-w-4xl mx-auto px-6 py-16 text-center">
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            {tr(t.about.label, lang)}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5">
            {tr(t.about.title, lang)}
          </h1>
          <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto leading-relaxed">
            {tr(t.about.sub, lang)}
          </p>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-16">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tr(t.about.problemTitle, lang)}</h2>
            <div className="space-y-4 text-[var(--muted)] leading-relaxed">
              <p>{tr(t.about.p1, lang)}</p>
              <p>
                {tr(t.about.p2, lang)}{" "}
                <strong className="text-white">{tr(t.about.p2strong, lang)}</strong>
              </p>
              <p>{tr(t.about.p3, lang)}</p>
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-20">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">{tr(t.about.howWeWork, lang)}</h2>
            <p className="text-[var(--muted)] text-center mb-12">{tr(t.about.principles, lang)}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.values.map((v, i) => {
                const Icon = valueIcons[i];
                return (
                  <div key={i} className="rounded-xl border border-[var(--border)] p-6">
                    <div className="w-9 h-9 rounded-lg bg-[var(--accent)]/15 flex items-center justify-center text-[var(--accent)] mb-4">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{tr(v.title, lang)}</h3>
                    <p className="text-[var(--muted)] text-sm leading-relaxed">{tr(v.desc, lang)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">{tr(t.about.techStack, lang)}</h2>
          <p className="text-[var(--muted)] text-center mb-10">{tr(t.about.techSub, lang)}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stack.map((s) => (
              <div key={s.name} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
                <p className="text-[var(--muted)] text-xs uppercase tracking-wider mb-1">{tr(s.category, lang)}</p>
                <p className="text-white font-semibold">{s.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-3">{tr(t.about.together, lang)}</h2>
            <p className="text-[var(--muted)] mb-6">{tr(t.about.togetherSub, lang)}</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-semibold transition-all">
              {tr(t.about.getInTouch, lang)} <ArrowRight size={15} />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
