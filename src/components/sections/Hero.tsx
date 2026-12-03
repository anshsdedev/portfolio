import Image from "next/image";
import { clientLogos, site, stats } from "@/data/site";
import { Container } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { LocalTime } from "./Header";
import portrait from "@/assets/portrait.webp";

const heroStats = [
  { value: stats.experience.value, label: "Years building web apps, APIs & AI products" },
  { value: "2024", label: stats.award.title },
  { value: stats.availability.value, label: site.availability },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#3b0609] text-white">
      {/* Layered dark-red backdrop with a faint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_10%,rgba(220,38,38,0.45),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(127,29,29,0.9),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <Container className="relative pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 ring-1 ring-white/15">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Available · {site.availability}
            </p>

            <h1 className="mt-7 font-display text-[clamp(2.9rem,10vw,7.25rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
              Full Stack
              <span className="block font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.02em] text-red-200">
                Developer.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              I&apos;m <span className="font-semibold text-white">{site.name}</span>. {site.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-red-950 shadow-lg shadow-black/20 transition-colors hover:bg-red-50"
              >
                Let&apos;s work together <Icon name="arrow-right" className="size-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
              >
                View portfolio
              </a>
            </div>
          </div>

          {/* Identity card */}
          <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
            <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2.25rem] bg-red-500/25 blur-sm" />
            <div className="relative flex aspect-[4/5.6] flex-col justify-between overflow-hidden rounded-[2rem] bg-white p-6 text-red-950 shadow-2xl shadow-black/40 sm:p-7">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-red-950/55">
                <span>Portfolio · {new Date().getFullYear()}</span>
                <span className="size-2.5 rounded-full bg-red-700" aria-hidden />
              </div>
              <div className="relative my-4 min-h-0 flex-1 overflow-hidden rounded-2xl bg-red-100">
                <Image
                  src={portrait}
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 30vw, 22rem"
                  className="object-cover object-[center_25%]"
                />
              </div>
              <div className="border-t border-red-950/10 pt-4">
                <p className="font-display text-xl font-extrabold tracking-tight">{site.name}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-red-950/60">
                  {site.address}
                  <span aria-hidden className="text-red-950/25">·</span>
                  <span className="text-red-950">
                    <LocalTime /> {site.timeZoneLabel}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:mt-20 sm:grid-cols-3">
          {heroStats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-3 sm:block">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{s.value}</dd>
              <dd className="text-sm text-white/60 sm:mt-1.5">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* Client strip */}
      <div className="relative bg-white py-7 text-ink">
        <Container>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-900/60">Clients I&apos;ve built for</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5" aria-label="Clients">
            {clientLogos.map((c) => (
              <li key={c.name} className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-red-950/10">
                  {c.logo ? (
                    <Image src={c.logo} alt="" sizes="36px" className="h-auto max-h-full w-auto max-w-full object-contain" />
                  ) : (
                    <span className="text-[11px] font-bold tracking-tight text-red-950">{c.monogram}</span>
                  )}
                </span>
                <span className="min-w-0 text-left leading-tight">
                  <span className="block text-[13px] font-semibold text-ink sm:text-sm">{c.name}</span>
                  <span className="mt-0.5 block text-[11px] text-ink/50">{c.person}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
