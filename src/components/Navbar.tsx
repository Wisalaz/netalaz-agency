"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { t, tr } from "@/lib/translations";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang } = useLanguage();

  const links = [
    { href: "/",         label: tr(t.nav.home,     lang) },
    { href: "/services", label: tr(t.nav.services, lang) },
    { href: "/about",    label: tr(t.nav.about,    lang) },
    { href: "/contact",  label: tr(t.nav.contact,  lang) },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Netalaz"
            width={140}
            height={48}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  pathname === l.href
                    ? "text-white bg-[var(--surface-2)]"
                    : "text-[var(--muted)] hover:text-white hover:bg-[var(--surface)]"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side: lang toggle + CTA */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language toggle */}
          <div className="flex items-center rounded-lg border border-[var(--border)] overflow-hidden text-xs font-semibold">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 transition-colors ${lang === "en" ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-white"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("fr")}
              className={`px-3 py-1.5 transition-colors ${lang === "fr" ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-white"}`}
            >
              FR
            </button>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white text-sm font-medium transition-colors"
          >
            {tr(t.nav.cta, lang)}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[var(--muted)] hover:text-white"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`px-4 py-2.5 rounded-lg text-sm ${
                pathname === l.href
                  ? "text-white bg-[var(--surface-2)]"
                  : "text-[var(--muted)] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {/* Mobile lang toggle */}
          <div className="flex gap-2 mt-1">
            {(["en", "fr"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border border-[var(--border)] transition-colors ${lang === l ? "bg-[var(--accent)] text-white border-[var(--accent)]" : "text-[var(--muted)]"}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-1 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-white text-sm font-medium text-center"
          >
            {tr(t.nav.cta, lang)}
          </Link>
        </div>
      )}
    </header>
  );
}
