import { faqs, site, type HeadlinePart } from "@/data/site";
import { Container, SectionLabel, SplitHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { initials } from "@/lib/identity";

const heading: HeadlinePart[] = [
  { text: "Got Questions?", tone: "accent" },
  { text: " Here Are Answers To The Ones I Hear Most Often.", tone: "strong" },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="relative mx-3 overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#1a0406,#4a0a0f)] py-16 text-white sm:mx-4 sm:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_0%,rgba(185,28,28,0.35),transparent_70%)]"
      />
      <Container inPanel className="relative">
        <SectionLabel dark>Frequently Asked Questions</SectionLabel>
        <SplitHeading parts={heading} dark className="mt-6" />

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)]">
          <aside className="flex flex-col rounded-3xl bg-gradient-to-br from-white via-red-50 to-red-200 p-6 text-ink sm:p-8">
            <span aria-hidden className="grid size-12 place-items-center rounded-full bg-red-900 font-display text-sm font-extrabold text-white ring-2 ring-white">
              {initials}
            </span>
            <h3 className="mt-10 text-lg font-bold uppercase tracking-tight">Book a 15 min call</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/60">
              Have a project in mind? Send me a message on LinkedIn and we can set up a quick call.
            </p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-cta mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-pink/25 transition-opacity hover:opacity-90"
            >
              Message me on LinkedIn <Icon name="arrow-up-right" className="size-3.5" />
            </a>
          </aside>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                name="faq"
                open={i === 0}
                className="group rounded-2xl bg-white text-ink shadow-sm open:ring-2 open:ring-lilac"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="size-4 shrink-0 text-ink/60 group-open:hidden" />
                  <Icon name="minus" className="hidden size-4 shrink-0 text-ink/60 group-open:block" />
                </summary>
                <p className="border-t border-ink/10 px-5 py-4 text-sm leading-relaxed text-ink/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
