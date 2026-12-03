"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { initials, resumeHref } from "@/lib/identity";

/** Monogram used in the header and footer. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#home"
      aria-label={`${site.name}, back to top`}
      className={`font-display text-2xl font-extrabold leading-none tracking-[-0.06em] ${className}`}
    >
      {initials}
      <span className="text-red-500">.</span>
    </a>
  );
}

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

/** Fixed header: white-on-red over the hero, red-on-white once the page scrolls. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300 ${
        scrolled ? "bg-white/95 text-ink shadow-[0_1px_0_rgba(69,10,10,0.08)] backdrop-blur-md" : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[120rem] items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`rounded-full px-4 py-2 transition-colors ${
                    scrolled ? "hover:bg-red-50 hover:text-red-900" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {resumeHref && (
            <a
              href={resumeHref}
              download
              className={`hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold ring-1 transition-colors sm:inline-flex ${
                scrolled ? "ring-ink/15 hover:bg-red-50" : "ring-white/30 hover:bg-white/10"
              }`}
            >
              <Icon name="download" className="size-4" /> Resume
            </a>
          )}
          <a
            href="#contact"
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
              scrolled ? "bg-red-900 text-white hover:bg-red-800" : "bg-white text-red-950 hover:bg-red-50"
            }`}
          >
            Let&apos;s talk <Icon name="arrow-up-right" className="size-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
