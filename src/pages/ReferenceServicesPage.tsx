import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ReferencePageHero } from "@/components/common/ReferencePageHero";
import { ActionLink } from "@/components/common/Button";
import { ROUTES } from "@/lib/routes";
import { LOCAL_MEDIA } from "@/lib/localMedia";
import { refImage, REF_SERVICES } from "@/data/reference";
import { packageEventSlug } from "@/data/packageCatalog";

const process = [
  ["Consultation", "We listen to your vision, requirements, and budget", "A relaxed 45-minute conversation — in person, on call or over chai — to understand who your guests are and how you want them to feel."],
  ["Proposal", "Custom event plan with timeline and pricing", "Within 5 days you receive a mood board, line-item budget and timeline. No hidden costs, revisions included."],
  ["Planning", "Vendor booking, design finalisation, logistics", "We lock vendors, finalise design renders, build run-sheets and keep you updated with a weekly check-in."],
  ["Execution", "Flawless on-site coordination and management", "Our crew arrives first and leaves last. A dedicated lead manages every cue so you stay present."],
  ["Follow-Up", "Post-event feedback and relationship building", "Photos, vendor settlements, a feedback call — and a note on your anniversary next year."],
] as const;

const faqs = [
  ["How far in advance should I book?", "For weddings: 6-12 months. For corporate events: 2-6 months. For social events: 1-3 months."],
  ["Do you work with a specific budget range?", "We work with budgets starting from ₹50,000 for intimate events up to ₹50 lakhs+ for large-scale productions."],
  ["Can you work with vendors I've already selected?", "Absolutely! We're happy to coordinate with your preferred vendors or recommend our trusted network."],
  ["What's included in your full-service planning?", "Everything from initial concept to final cleanup: design, vendor management, logistics, coordination, and troubleshooting."],
  ["Do you only plan events in Pune?", "While based in Pune, we plan events across Maharashtra and can travel nationwide for destination events."],
] as const;

export function ReferenceServicesPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return <>
    <ReferencePageHero image={LOCAL_MEDIA.pageHeroes.services} eyebrow="Services" title="Our services" subtitle="Comprehensive event management tailored to your needs." />

    <section className="editorial-container space-y-28 py-28">
      {REF_SERVICES.map((service, index) => <div key={service.title} className="grid items-center gap-12 lg:grid-cols-12">
        <div className={`lg:col-span-6 ${index % 2 ? "lg:order-2" : ""}`}><img src={refImage(service.image, 1000)} alt={service.title} className="aspect-[4/3] w-full object-cover shadow-[var(--shadow-card)]" /></div>
        <div className={`lg:col-span-6 ${index % 2 ? "lg:pr-10" : "lg:pl-10"}`}>
          <p className="editorial-kicker">Category 0{index + 1}</p>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-royal-maroon">{service.title}</h2>
          <p className="mt-4 leading-relaxed text-deep-charcoal/70">{service.description}</p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">{service.includes.map((item) => <li key={item} className="flex gap-2 text-sm text-deep-charcoal/80"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-terracotta" />{item}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink to={`${ROUTES.contact}?service=${encodeURIComponent(service.title)}`} variant="primary" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>{service.cta}</ActionLink>
            <ActionLink to={`${ROUTES.packages}#package-${packageEventSlug(service.packageEvent)}`} variant="outline" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>{service.packageCta}</ActionLink>
          </div>
        </div>
      </div>)}
    </section>

    <section className="relative overflow-hidden bg-deep-charcoal py-28 text-warm-ivory">
      <div aria-hidden="true" className="absolute -right-32 top-12 h-96 w-96 rounded-full border border-terracotta/15" />
      <div aria-hidden="true" className="absolute -bottom-48 -left-24 h-[30rem] w-[30rem] rounded-full border border-warm-peach/10" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(215,164,59,.14),transparent_30%),linear-gradient(135deg,rgba(23,61,53,.45),transparent_55%)]" />
      <div className="editorial-container relative">
        <div className="max-w-2xl">
          <p className="editorial-kicker !text-warm-peach">Our process</p>
          <h2 className="mt-4 font-heading text-5xl font-semibold leading-[.98] text-warm-ivory md:text-7xl">How we work</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-warm-ivory/70">A calm, considered process that turns a first conversation into an event everyone remembers for the right reasons.</p>
        </div>

        <ol className="relative mt-16 grid gap-5 md:grid-cols-5 md:gap-3">
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gradient-to-r from-terracotta/20 via-terracotta/80 to-terracotta/20 md:block" />
          {process.map(([title, summary, detail], index) => <li key={title} className="group relative rounded-2xl border border-warm-ivory/10 bg-warm-ivory/[.045] p-5 transition duration-500 hover:-translate-y-2 hover:border-terracotta/60 hover:bg-warm-ivory/[.09] md:p-6">
            <div className="relative z-10 flex items-center gap-3">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-terracotta bg-deep-charcoal font-heading text-2xl text-warm-peach shadow-[0_0_0_7px_rgba(43,7,22,.75)] transition duration-500 group-hover:bg-terracotta group-hover:text-deep-charcoal">0{index + 1}</span>
              <span className="h-px flex-1 bg-warm-ivory/15 md:hidden" />
            </div>
            <h3 className="mt-8 font-heading text-2xl font-semibold text-warm-ivory">{title}</h3>
            <p className="mt-3 text-sm font-medium leading-relaxed text-warm-peach">{summary}</p>
            <p className="mt-4 border-t border-warm-ivory/10 pt-4 text-sm leading-relaxed text-warm-ivory/60">{detail}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="editorial-container max-w-3xl py-28">
      <div className="text-center"><p className="editorial-kicker">FAQ</p><h2 className="mt-4 font-heading text-4xl font-semibold text-royal-maroon">Frequently asked questions</h2></div>
      <div className="mt-10 divide-y divide-deep-charcoal/15 border-y border-deep-charcoal/15">{faqs.map(([question, answer], index) => <div key={question}><button type="button" onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index} className="flex w-full items-center justify-between gap-4 py-6 text-left"><span className="font-heading text-xl text-royal-maroon">{question}</span><span className={`text-2xl text-terracotta transition-transform ${activeFaq === index ? "rotate-45" : ""}`}>+</span></button>{activeFaq === index ? <p className="pb-6 text-deep-charcoal/70">{answer}</p> : null}</div>)}</div>
    </section>
  </>;
}
