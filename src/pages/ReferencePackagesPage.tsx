import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ActionLink } from "@/components/common/Button";
import { ReferencePageHero } from "@/components/common/ReferencePageHero";
import {
  PACKAGE_ADD_ONS,
  PACKAGE_CATEGORIES,
  PACKAGE_EVENTS,
  PACKAGE_LEAD_TIMES,
  PACKAGE_TERMS,
  type PackageEvent,
  type PackageTier,
  packageEventSlug,
} from "@/data/packageCatalog";
import { LOCAL_MEDIA } from "@/lib/localMedia";
import { ROUTES } from "@/lib/routes";

const allCategories = "All Events";
const totalPackageOptions = PACKAGE_EVENTS.reduce((total, event) => total + event.tiers.length, 0);

function enquiryUrl(event: PackageEvent, tier: PackageTier) {
  const params = new URLSearchParams({
    category: event.categoryId,
    event: event.name,
    package: tier.name,
    price: tier.price,
  });
  return `${ROUTES.contact}?${params.toString()}`;
}

function TierCard({ event, tier, index }: { event: PackageEvent; tier: PackageTier; index: number }) {
  const visibleInclusions = tier.includes.slice(0, 4);
  const additionalInclusions = tier.includes.slice(4);
  const tone = index === 3
    ? "border-royal-maroon/35 bg-royal-maroon/[.035]"
    : index === 2
      ? "border-royal-green/25 bg-royal-green/[.035]"
      : index === 1
        ? "border-warm-peach/80 bg-warm-peach/[.18]"
        : "border-deep-charcoal/12 bg-pure-white";

  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-terracotta/50 hover:shadow-[var(--shadow-card)] md:p-7 ${tone}`}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-terracotta via-warm-peach to-royal-green opacity-80" />
      <div className="flex items-start justify-between gap-4 border-b border-deep-charcoal/10 pb-5">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[.22em] text-terracotta">Option 0{index + 1}</p>
          <h4 className="mt-2 font-heading text-2xl font-semibold leading-tight text-royal-maroon">{tier.name}</h4>
        </div>
        <span className="mt-1 h-3 w-3 shrink-0 rotate-45 bg-warm-peach transition duration-300 group-hover:rotate-90" aria-hidden="true" />
      </div>
      <p className="mt-5 font-heading text-3xl font-semibold tracking-tight text-royal-green">{tier.price}</p>
      {tier.note ? <p className="mt-2 text-xs leading-relaxed text-deep-charcoal/60">{tier.note}</p> : null}
      <ul className="mt-6 space-y-3 text-sm leading-relaxed text-deep-charcoal/78">
        {visibleInclusions.map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" /><span>{item}</span></li>)}
      </ul>
      {additionalInclusions.length > 0 ? (
        <details className="group mt-4 border-t border-deep-charcoal/10 pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[.14em] text-royal-maroon [&::-webkit-details-marker]:hidden">
            View all inclusions
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-deep-charcoal/78">
            {additionalInclusions.map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
        </details>
      ) : null}
      <ActionLink to={enquiryUrl(event, tier)} variant="outline" fullWidth className="mt-auto !rounded-xl pt-3" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Enquire now</ActionLink>
    </article>
  );
}

function EventPackageGroup({ event, index }: { event: PackageEvent; index: number }) {
  return (
    <section id={`package-${packageEventSlug(event.name)}`} className="package-event-group scroll-mt-28 border-t border-deep-charcoal/12 pt-16 first:border-t-0 first:pt-0">
      <div className="relative mb-9 max-w-4xl border-l-2 border-terracotta pl-5 md:pl-7">
        <p className="editorial-kicker">Event {String(index + 1).padStart(2, "0")} <span className="text-deep-charcoal/30">/</span> {event.category.split(" & ")[0]}</p>
        <h3 className="mt-3 font-heading text-3xl font-semibold leading-tight text-royal-maroon md:text-4xl">{event.name}</h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-deep-charcoal/70">{event.description}</p>
        {event.note ? <p className="mt-4 max-w-3xl text-xs leading-relaxed text-deep-charcoal/65">{event.note}</p> : null}
      </div>
      <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
        {event.tiers.map((tier, tierIndex) => <TierCard key={tier.name} event={event} tier={tier} index={tierIndex} />)}
      </div>
    </section>
  );
}

export function ReferencePackagesPage() {
  const [filter, setFilter] = useState(allCategories);
  const filteredEvents = useMemo(
    () => PACKAGE_EVENTS.filter((event) => filter === allCategories || event.category === filter),
    [filter],
  );
  const visibleTierCount = filteredEvents.reduce((total, event) => total + event.tiers.length, 0);

  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) return;

    const scrollToPackage = () => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    // Wait for the lazy-loaded page and package sections to finish rendering.
    const frameId = window.requestAnimationFrame(scrollToPackage);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  return <>
    <ReferencePageHero image={LOCAL_MEDIA.pageHeroes.packages} imageOverlay="bg-[linear-gradient(90deg,rgba(20,3,10,.78),rgba(20,3,10,.38)_55%,rgba(20,3,10,.58)),linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.45))]" eyebrow="Packages & pricing" title="A considered plan for every occasion." subtitle="Explore clear, editable package options for celebrations, weddings, corporate events and cultural gatherings across Pune and nearby Maharashtra." />

    <section className="bg-warm-ivory py-16 md:py-24">
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,.72fr)] lg:items-end">
          <div className="max-w-3xl">
          <p className="editorial-kicker">The package menu</p>
          <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight text-royal-maroon md:text-6xl">Everything you need, clearly laid out.</h2>
          <p className="mt-5 text-base leading-relaxed text-deep-charcoal/70 md:text-lg">Choose an event type to compare the package tiers, inclusions and indicative pricing. Every proposal is then refined around your date, venue, guest count and priorities.</p>
          </div>
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-royal-maroon/15 bg-royal-maroon/15">
            <div className="bg-pure-white p-4 md:p-5"><p className="font-heading text-3xl font-semibold text-royal-maroon">15</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-[.16em] text-deep-charcoal/55">Event types</p></div>
            <div className="bg-pure-white p-4 md:p-5"><p className="font-heading text-3xl font-semibold text-royal-green">{totalPackageOptions}</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-[.16em] text-deep-charcoal/55">Package options</p></div>
            <div className="bg-royal-maroon p-4 text-warm-ivory md:p-5"><p className="font-heading text-3xl font-semibold text-warm-peach">Pune</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-[.16em] text-warm-ivory/65">& nearby</p></div>
          </div>
        </div>

        <nav className="sticky top-20 z-20 mt-12 border-y border-deep-charcoal/12 bg-warm-ivory/95 py-5 backdrop-blur-md" aria-label="Filter packages by event category">
          <div className="flex flex-wrap gap-2">
            {[allCategories, ...PACKAGE_CATEGORIES.map((category) => category.name)].map((category) => <button key={category} type="button" onClick={() => setFilter(category)} aria-pressed={filter === category} className={`rounded-full border px-4 py-2.5 text-left text-sm font-medium transition ${filter === category ? "border-royal-maroon bg-royal-maroon text-warm-ivory" : "border-deep-charcoal/20 bg-pure-white text-deep-charcoal hover:border-terracotta hover:text-terracotta"}`}>{category}</button>)}
          </div>
        </nav>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-deep-charcoal/60" aria-live="polite">
          <p>{filteredEvents.length} event types · {visibleTierCount} package options</p>
          <p>Indicative pricing for Pune & nearby Maharashtra</p>
        </div>

        <div className="mt-14 space-y-24">
          {filteredEvents.map((event, index) => <EventPackageGroup key={event.name} event={event} index={index} />)}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden bg-royal-green py-20 text-warm-ivory md:py-24">
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full border border-warm-peach/15" />
      <div aria-hidden="true" className="absolute -bottom-56 -left-32 h-[28rem] w-[28rem] rounded-full border border-terracotta/20" />
      <div className="editorial-container">
        <div className="max-w-2xl">
          <p className="editorial-kicker !text-warm-peach">Optional additions</p>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-warm-ivory md:text-6xl">Make the moment your own.</h2>
          <p className="mt-5 leading-relaxed text-warm-ivory/70">Add-on services are quoted separately, so you only pay for what your event actually needs.</p>
        </div>
        <div className="relative mt-12 grid gap-px overflow-hidden rounded-2xl border border-warm-ivory/15 bg-warm-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGE_ADD_ONS.map(([service, price]) => <div key={service} className="flex items-center justify-between gap-4 bg-royal-green p-5"><span className="text-sm text-warm-ivory/85">{service}</span><span className="shrink-0 text-right font-heading text-lg text-warm-peach">{price}</span></div>)}
        </div>
      </div>
    </section>

    <section className="bg-pure-white py-20 md:py-24">
      <div className="editorial-container grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,.8fr)] lg:gap-20">
        <div>
          <p className="editorial-kicker">Before you book</p>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-royal-maroon md:text-5xl">Clear terms. Calm planning.</h2>
          <ul className="mt-8 space-y-4">
            {PACKAGE_TERMS.map((term) => <li key={term} className="flex items-start gap-3 border-b border-deep-charcoal/10 pb-4 text-sm leading-relaxed text-deep-charcoal/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-terracotta" />{term}</li>)}
          </ul>
          <p className="mt-8 text-xs leading-relaxed text-deep-charcoal/55">All listed prices are indicative suggested prices for Pune and nearby Maharashtra. Unless explicitly included, venue, catering and 18% GST are additional. We will confirm the final scope and quote before booking.</p>
        </div>
        <div className="relative h-fit overflow-hidden rounded-2xl border border-royal-maroon/10 bg-warm-peach/35 p-7 md:p-9">
          <span aria-hidden="true" className="absolute right-8 top-8 h-12 w-12 rotate-45 border border-terracotta/40" />
          <p className="editorial-kicker">Recommended lead times</p>
          <h3 className="mt-4 font-heading text-3xl font-semibold text-royal-maroon">Start with enough room to plan well.</h3>
          <dl className="mt-8 space-y-4">
            {PACKAGE_LEAD_TIMES.map(([eventType, timing]) => <div key={eventType} className="flex items-start justify-between gap-5 border-b border-royal-maroon/15 pb-4"><dt className="text-sm text-deep-charcoal/75">{eventType}</dt><dd className="text-right text-sm font-semibold text-royal-maroon">{timing}</dd></div>)}
          </dl>
          <ActionLink to={ROUTES.contact} variant="primary" className="mt-9" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Discuss your event</ActionLink>
        </div>
      </div>
    </section>
  </>;
}
