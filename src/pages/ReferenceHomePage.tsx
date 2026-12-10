import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, CalendarCheck2, Camera, CheckCircle2, Gift, HeartHandshake, Palette, ShieldCheck, Sparkles, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ActionLink } from "@/components/common/Button";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { VideoStorySection } from "@/components/sections/VideoStorySection";
import { ROUTES } from "@/lib/routes";
import { HOMEPAGE_MEDIA } from "@/lib/homepageMedia";
import { LOCAL_MEDIA } from "@/lib/localMedia";
import { portfolioImage, REF_MEDIA, REF_PORTFOLIO, REF_TESTIMONIALS } from "@/data/reference";
import anubhavHighlight from "@/assets/images/anubhav-event-productions-vA7c_aEqKnk-unsplash.jpg";
import haldiHighlight from "@/assets/images/theme-haldi.jpg";
import rajasthaniHighlight from "@/assets/images/theme-rajasthani.jpg";
import amishHighlight from "@/assets/images/amish-thakkar-BEdxXAiRfRM-unsplash.jpg";
import roshanHighlight from "@/assets/images/roshan-pms-2XXQkrL0k-Q-unsplash.jpg";

const trustCards = [
  ["Thoughtful Planning", "Clear steps, timelines and decisions from the very first conversation.", ShieldCheck, true],
  ["Creative Direction", "A distinctive visual point of view shaped around your occasion.", Palette, false],
  ["Reliable Delivery", "Careful coordination that keeps the moving parts calm and on time.", CheckCircle2, true],
  ["Personal Attention", "A responsive partner who listens closely and keeps your priorities visible.", HeartHandshake, false],
  ["Guest-First Detail", "Small touches that make people feel welcomed, comfortable and included.", Sparkles, true],
  ["Support That Stays", "Practical guidance before, during and after the event is complete.", ShieldCheck, false],
] as const;

const services = trustCards;

function TrustCard({ title, description, Icon, light }: { title: string; description: string; Icon: LucideIcon; light: boolean }) {
  return <article className={`flex min-h-28 items-center gap-3 rounded-2xl border p-4 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card)] sm:p-5 ${light ? "border-warm-peach/80 bg-warm-peach text-royal-maroon" : "border-warm-ivory/20 bg-royal-green/80 text-warm-ivory"}`}><span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border ${light ? "border-royal-maroon/20 bg-royal-maroon text-warm-peach" : "border-warm-ivory/20 bg-deep-charcoal/40 text-warm-ivory"}`}><Icon className="h-6 w-6" aria-hidden="true" /></span><div><h3 className={`font-heading text-lg font-semibold ${light ? "text-royal-maroon" : "text-warm-ivory"}`}>{title}</h3><p className={`mt-1 text-xs leading-relaxed ${light ? "text-deep-charcoal/75" : "text-warm-ivory/70"}`}>{description}</p></div></article>;
}

const showcaseServices = [
  ["Event Planning & Coordination", "Timelines, vendors and event-day flow brought together with care.", CalendarCheck2, LOCAL_MEDIA.serviceImages[0]],
  ["Decor & Theme Setup", "A distinctive visual direction for your venue, celebration and guests.", Palette, LOCAL_MEDIA.serviceImages[1]],
  ["Catering Services", "Thoughtful food planning for a comfortable guest experience.", Utensils, LOCAL_MEDIA.serviceImages[2]],
  ["Photography & Videography", "Capture the atmosphere, people and details that make the day yours.", Camera, LOCAL_MEDIA.homePortfolio[2]],
  ["Custom Event Solutions", "Flexible support shaped around the occasion you are bringing to life.", Gift, LOCAL_MEDIA.homePortfolio[4]],
] as const;

const HOME_RECENT_WORK = [
  ...REF_PORTFOLIO.slice(0, 6),
  ["Traditional Maharashtrian Celebration", "Traditional Indian Events", "Maharashtra", "Traditional Indian celebration", REF_MEDIA.maharashtrian, "A warm Maharashtrian setting with marigold details and traditional ceremony styling."] as const,
] as const;

const HERO_AUTOPLAY_INTERVAL = 6000;
const heroImagePreloadCache = new Map<string, Promise<void>>();

function preloadHeroImage(src: string): Promise<void> {
  const existing = heroImagePreloadCache.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    let settled = false;

    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const decodeAndResolve = () => {
      if (typeof img.decode === "function") {
        img.decode().then(done, done);
      } else {
        done();
      }
    };

    img.onload = decodeAndResolve;
    img.onerror = done;
    img.src = src;

    if (img.complete) {
      decodeAndResolve();
    }
  });

  heroImagePreloadCache.set(src, promise);
  return promise;
}

function ShowcaseServiceCard({ title, description, Icon, image }: { title: string; description: string; Icon: LucideIcon; image: string }) {
  return <ActionLink to={`${ROUTES.contact}?service=${encodeURIComponent(title)}`} variant="ghost" className="group flex h-32 w-full items-center gap-3 !rounded-2xl !border !border-royal-maroon/10 !bg-warm-ivory !p-3 !text-left text-royal-maroon shadow-[0_12px_28px_rgba(20,0,8,.15)] transition duration-500 hover:-translate-y-2 hover:!border-terracotta hover:!bg-pure-white hover:shadow-[0_20px_38px_rgba(20,0,8,.3)] focus-visible:-translate-y-2 focus-visible:shadow-[0_20px_38px_rgba(20,0,8,.3)]"><span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-royal-maroon text-warm-peach"><img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" /><Icon className="relative z-10 h-5 w-5" aria-hidden="true" /></span><span className="min-w-0"><span className="block font-heading text-base font-semibold leading-tight sm:text-lg">{title}</span><span className="mt-1 block text-[11px] leading-snug text-deep-charcoal/65">{description}</span></span><ArrowRight className="ml-auto h-4 w-4 shrink-0 text-terracotta transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" /></ActionLink>;
}

function ServiceHighlight({
  image,
  className,
  sizeClass,
  alt,
}: {
  image: string;
  className: string;
  sizeClass: string;
  alt: string;
}) {
  return <div tabIndex={0} aria-label={alt} className={`group absolute overflow-visible rotate-45 border-warm-peach shadow-xl transition duration-700 ease-out hover:z-30 hover:scale-[1.5] focus-within:z-30 focus-within:scale-[1.5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-peach motion-reduce:transition-none ${className} ${sizeClass}`}>
    <div className="absolute inset-0 overflow-hidden">
      <div className="relative h-full w-full -rotate-45">
        <img src={image} alt={alt} className="h-full w-full scale-[1.42] object-cover transition duration-700 ease-out group-hover:scale-[1.8] motion-reduce:transition-none" />
      </div>
    </div>
  </div>;
}

type TestimonialItem = (typeof REF_TESTIMONIALS)[number];

function HomeTestimonialsSection({ testimonial, testimonialIndex, onSelect }: { testimonial: TestimonialItem; testimonialIndex: number; onSelect: (index: number) => void }) {
  const [quote, name, event] = testimonial;
  const previousIndex = (testimonialIndex - 1 + REF_TESTIMONIALS.length) % REF_TESTIMONIALS.length;
  const nextIndex = (testimonialIndex + 1) % REF_TESTIMONIALS.length;

  return <section id="testimonials" className="relative overflow-hidden bg-royal-maroon py-14 text-warm-ivory md:py-20"><div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(215,164,59,.18),transparent_28%),linear-gradient(125deg,#2b0716,#4a1025_58%,#260912)]" /><div aria-hidden="true" className="absolute -right-24 top-12 h-64 w-64 rounded-full border border-warm-peach/10" /><div aria-hidden="true" className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full border border-terracotta/10" /><div className="editorial-container relative"><div className="grid items-center gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-12"><div className="max-w-md"><p className="editorial-kicker !text-warm-peach">05  -  Testimonials</p><h2 className="mt-5 font-heading text-4xl font-semibold leading-[.98] text-warm-ivory sm:text-5xl md:text-6xl">What our clients <em className="text-terracotta">say</em></h2><p className="mt-5 max-w-sm text-sm leading-relaxed text-warm-ivory/70">A few words from the people who trusted us with their important moments.</p><div className="mt-7 flex items-center gap-3"><button type="button" onClick={() => onSelect(previousIndex)} aria-label="Previous testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-warm-peach/50 text-warm-peach transition hover:bg-warm-peach hover:text-royal-maroon"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button><button type="button" onClick={() => onSelect(nextIndex)} aria-label="Next testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-warm-peach/50 text-warm-peach transition hover:bg-warm-peach hover:text-royal-maroon"><ArrowRight className="h-4 w-4" aria-hidden="true" /></button><span className="ml-1 text-xs uppercase tracking-[.18em] text-warm-ivory/55">{String(testimonialIndex + 1).padStart(2, "0")} / {String(REF_TESTIMONIALS.length).padStart(2, "0")}</span></div></div><article className="relative mx-auto w-full max-w-4xl bg-warm-ivory text-royal-maroon shadow-[0_20px_50px_rgba(0,0,0,.28)]"><div className="p-6 sm:p-8 md:p-10"><div aria-live="polite"><div className="flex gap-1 text-terracotta" aria-label="Five star rating">{[1, 2, 3, 4, 5].map((star) => <span key={star} aria-hidden="true">&#9733;</span>)}</div><span className="mt-5 block font-heading text-6xl leading-none text-terracotta/35">&#8220;</span><blockquote className="-mt-3 max-w-3xl font-heading text-xl leading-relaxed text-royal-maroon sm:text-2xl md:text-3xl">{quote}</blockquote><div className="mt-6 flex flex-col gap-1 border-t border-royal-maroon/15 pt-5 sm:flex-row sm:items-end sm:justify-between"><p className="font-semibold text-royal-maroon">{name}</p><p className="text-xs font-semibold uppercase tracking-[.14em] text-terracotta">{event}</p></div></div><div className="mt-6 flex items-center justify-between gap-4 border-t border-royal-maroon/10 pt-5"><div className="flex gap-2" role="group" aria-label="Choose testimonial">{REF_TESTIMONIALS.map((item, index) => <button key={item[1]} type="button" aria-label={`Show testimonial ${index + 1}`} aria-pressed={testimonialIndex === index} onClick={() => onSelect(index)} className={`h-1.5 rounded-full transition-all ${testimonialIndex === index ? "w-8 bg-terracotta" : "w-1.5 bg-royal-maroon/25 hover:bg-terracotta/60"}`} />)}</div><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-deep-charcoal/45">Good Vision</span></div></div></article></div></div></section>;
}

export function ReferenceHomePage() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const heroSlides = LOCAL_MEDIA.heroBackgroundSlides;
  const targetSlideRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Warm up upcoming hero slides sequentially so bg1..bg9 are decoded before they enter.
  useEffect(() => {
    let cancelled = false;

    async function warmSlides() {
      for (let offset = 1; offset < heroSlides.length; offset++) {
        if (cancelled) return;
        const idx = (heroSlide + offset) % heroSlides.length;
        await preloadHeroImage(heroSlides[idx]);
      }
    }

    void warmSlides();
    return () => {
      cancelled = true;
    };
  }, [heroSlide, heroSlides]);

  const selectHeroSlide = useCallback(
    (nextIndex: number) => {
      targetSlideRef.current = nextIndex;
      const nextSrc = heroSlides[nextIndex];
      void preloadHeroImage(nextSrc).then(() => {
        if (isMountedRef.current && targetSlideRef.current === nextIndex) {
          setHeroSlide(nextIndex);
        }
      });
    },
    [heroSlides],
  );

  useEffect(() => {
    if (heroSlides.length < 2) return;

    const timerId = window.setTimeout(() => {
      selectHeroSlide((heroSlide + 1) % heroSlides.length);
    }, HERO_AUTOPLAY_INTERVAL);

    return () => window.clearTimeout(timerId);
  }, [heroSlide, heroSlides.length, selectHeroSlide]);

  const testimonial = REF_TESTIMONIALS[testimonialIndex];

  return (
    <>
      <section data-motion-static className="relative flex min-h-svh items-center overflow-hidden bg-deep-charcoal">
        <div className="absolute inset-0 z-0 overflow-hidden bg-deep-charcoal" aria-live="off">
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={heroSlides[heroSlide]}
              src={heroSlides[heroSlide]}
              alt=""
              decoding="async"
              fetchPriority={heroSlide === 0 ? "high" : "auto"}
              initial={{ opacity: 0, scale: 1.08, zIndex: 2 }}
              animate={{ opacity: 1, scale: 1.14, zIndex: 2 }}
              exit={{ opacity: 1, scale: 1.14, zIndex: 1, transition: { duration: 0.85 } }}
              transition={{
                opacity: { duration: 0.8, ease: "easeOut" },
                scale: { duration: HERO_AUTOPLAY_INTERVAL / 1000, ease: "linear" },
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        </div>
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(0,0,0,.22),rgba(0,0,0,.16)_40%,rgba(0,0,0,.72))]" />
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="editorial-container relative z-[2] pb-20 pt-32 text-center">
          <span className="editorial-kicker !text-warm-peach">GOOD VISION EVENT MANAGEMENT  -  PUNE</span>
          <h1 className="mx-auto mt-6 max-w-6xl font-heading text-5xl font-semibold leading-[1.05] text-warm-ivory sm:text-6xl lg:text-7xl">We Turn Your Special Moments Into<br className="hidden lg:block" /> <em className="text-terracotta">Extraordinary Memories.</em></h1>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-warm-ivory/80 lg:max-w-5xl">From dream weddings and beautiful birthdays to grand celebrations<br className="hidden lg:block" /> and corporate events, we bring your vision to life with creativity, care, and perfection.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4"><ActionLink to={ROUTES.contact} variant="primary" size="lg" className="!bg-terracotta !text-deep-charcoal !border-terracotta hover:!bg-warm-peach" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Plan Your Event</ActionLink><a href="#work" className="inline-flex items-center justify-center rounded-full border border-warm-ivory/55 px-7 py-3.5 text-base font-medium text-warm-ivory transition hover:bg-warm-ivory hover:text-royal-maroon">View Our Work</a></div>
          <p className="mt-14 border-t border-warm-ivory/20 pt-8 text-sm uppercase tracking-[0.2em] text-warm-ivory/70">Planning, design and coordination under one roof</p>
          <div className="mt-8 flex justify-center gap-2" role="group" aria-label="Choose hero image"><span className="sr-only">Hero image {heroSlide + 1} of {heroSlides.length}</span>{heroSlides.map((slide, index) => <button key={slide} type="button" aria-label={`Show hero image ${index + 1}`} aria-pressed={heroSlide === index} onClick={() => selectHeroSlide(index)} className={`h-1.5 rounded-full transition-all ${heroSlide === index ? "w-8 bg-terracotta" : "w-1.5 bg-warm-ivory/50 hover:bg-warm-ivory"}`} />)}</div>
        </motion.div>
        <a href="#services" aria-label="Scroll down" className="absolute bottom-8 left-1/2 z-[2] -translate-x-1/2 text-warm-ivory/80"><ArrowDown className="h-7 w-7" aria-hidden="true" /></a>
      </section>

      <div className="flex flex-col [&>#services]:order-1 [&>#work]:order-2 [&>#why-us]:order-3 [&>section]:order-4">
        <section id="services" className="relative overflow-hidden bg-royal-green bg-cover bg-center py-16 text-warm-ivory md:py-20" style={{ backgroundImage: `url(${LOCAL_MEDIA.servicesBackground})` }}>
          <div className="editorial-container relative">
            <div className="mx-auto max-w-4xl text-center"><p className="editorial-kicker !text-warm-peach">01  -  Our service promise</p><h2 className="mt-5 font-heading text-5xl font-semibold leading-tight text-warm-ivory md:text-7xl">Why clients <em className="text-terracotta">trust</em> our process</h2><p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-warm-ivory/75">Your happiness is the measure of a well-run event. Here is what you can expect when Good Vision is part of the plan.</p><div className="mx-auto mt-7 h-px w-32 bg-terracotta" /></div>
            <div className="mt-14 grid items-center gap-5 lg:grid-cols-[1fr_minmax(18rem,24rem)_1fr] lg:gap-7"><div className="order-2 space-y-5 lg:order-1">{trustCards.slice(0, 3).map(([title, description, Icon, light]) => <TrustCard key={title} title={title} description={description} Icon={Icon} light={light} />)}</div><div className="order-1 flex justify-center lg:order-2"><div className="relative w-full max-w-sm"><div className="absolute -inset-3 rounded-t-[50%] rounded-b-[18%] border border-terracotta/80" /><div className="relative overflow-hidden rounded-t-[50%] rounded-b-[18%] bg-transparent shadow-2xl"><img src={LOCAL_MEDIA.servicesCenter} alt="Good Vision Event Management partnership" className="w-full object-contain" /></div></div></div><div className="order-3 space-y-5">{trustCards.slice(3).map(([title, description, Icon, light]) => <TrustCard key={title} title={title} description={description} Icon={Icon} light={light} />)}</div></div>
            <div className="mt-16 grid gap-6 border-t border-warm-ivory/20 pt-8 text-center sm:grid-cols-3"><div><p className="font-heading text-2xl text-terracotta">One brief</p><p className="mt-1 text-xs uppercase tracking-[.16em] text-warm-ivory/65">Clear direction</p></div><div className="border-warm-ivory/20 sm:border-x"><p className="font-heading text-2xl text-terracotta">One team</p><p className="mt-1 text-xs uppercase tracking-[.16em] text-warm-ivory/65">Connected execution</p></div><div><p className="font-heading text-2xl text-terracotta">One calm experience</p><p className="mt-1 text-xs uppercase tracking-[.16em] text-warm-ivory/65">From idea to finish</p></div></div>
          </div>
        </section>

        <section id="services-legacy" className="hidden">
          <div className="editorial-container">
            <div className="grid items-end gap-8 border-b border-deep-charcoal/12 pb-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7"><p className="editorial-kicker">01  -  Services</p><h2 className="mt-5 max-w-2xl font-heading text-5xl font-semibold leading-[.98] text-royal-maroon md:text-7xl">Everything your event needs, <em className="text-terracotta">thoughtfully handled.</em></h2></div>
              <div className="lg:col-span-4 lg:col-start-9"><p className="text-lg leading-relaxed text-deep-charcoal/70">We bring the invisible work into focus: the plan, the atmosphere, the timing and the guest experience.</p><ActionLink to={ROUTES.services} variant="ghost" className="mt-6 !px-0 !text-royal-maroon" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>See our full approach</ActionLink></div>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">{services.map(([title, description, Icon], index) => <motion.div key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8%" }} transition={{ delay: index * 0.1 }} className="group"><ActionLink to={ROUTES.services} variant="ghost" className="flex aspect-square h-full flex-col justify-between !rounded-none !border !border-deep-charcoal/12 !bg-pure-white !p-7 !text-left shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1 hover:!border-terracotta hover:shadow-[var(--shadow-card)] sm:!p-9"><div className="flex items-start justify-between gap-4"><span className="font-heading text-4xl text-terracotta/70">0{index + 1}</span><span className="grid h-12 w-12 place-items-center rounded-full border border-terracotta/40 text-royal-maroon transition-colors duration-500 group-hover:bg-terracotta group-hover:text-deep-charcoal"><Icon className="h-5 w-5" aria-hidden="true" /></span></div><div><h3 className="font-heading text-2xl font-semibold text-royal-maroon md:text-3xl">{title}</h3><p className="mt-4 max-w-sm text-sm leading-relaxed text-deep-charcoal/70">{description}</p><span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-royal-maroon transition-all group-hover:gap-3 group-hover:text-terracotta">Discover <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></div></ActionLink></motion.div>)}</div>
          </div>
        </section>

        <section id="services-legacy" className="hidden">
          <div className="editorial-container grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between border-l-2 border-terracotta py-2 pl-7 lg:col-span-4 lg:pr-10">
              <div className="flex h-full flex-col justify-between"><div><p className="editorial-kicker">01  -  Services</p><p className="mt-8 font-heading text-8xl leading-none text-royal-maroon/10 sm:text-[10rem]">01</p><h2 className="-mt-6 max-w-md font-heading text-5xl font-semibold leading-[.98] text-royal-maroon md:text-6xl">What we do <em className="text-terracotta">best</em></h2><p className="mt-7 max-w-sm text-base leading-relaxed text-deep-charcoal/70">One thoughtful team for the ideas, details and decisions that make an event feel truly yours.</p></div><ActionLink to={ROUTES.services} variant="primary" className="mt-10 w-fit" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Explore all services</ActionLink></div>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-7">{services.map(([title, description, Icon], index) => <motion.div key={title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px 0px -8%" }} transition={{ delay: index * 0.1 }} className="group"><ActionLink to={ROUTES.services} variant="ghost" className="grid min-h-32 grid-cols-[3.5rem_1fr_5rem] items-center gap-4 !rounded-none !border !border-warm-ivory/15 !bg-warm-ivory/[.06] !p-5 !text-left text-warm-ivory backdrop-blur-sm transition-all duration-500 hover:-translate-x-2 hover:!border-terracotta hover:!bg-warm-ivory/[.12] sm:grid-cols-[4rem_1fr_7rem] sm:gap-6 sm:!p-6"><span className="self-start font-heading text-3xl text-terracotta">0{index + 1}</span><div><div className="flex items-center gap-3"><Icon className="h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" /><h3 className="font-heading text-xl text-warm-ivory sm:text-2xl">{title}</h3></div><p className="mt-2 max-w-lg text-sm leading-relaxed text-warm-ivory/65">{description}</p><span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-terracotta transition-all group-hover:gap-3">View service <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></div><img src={LOCAL_MEDIA.serviceImages[index]} alt="" aria-hidden="true" className="h-20 w-full object-cover opacity-75 grayscale transition duration-500 group-hover:grayscale-0 sm:h-24" /></ActionLink></motion.div>)}</div>
          </div>
        </section>

        <section id="why-us" className="relative overflow-hidden bg-cover bg-center py-16 text-warm-ivory md:py-20" style={{ backgroundImage: `url(${LOCAL_MEDIA.servicesShowcaseBackground})` }}>
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(58,0,19,.18),rgba(35,0,10,.08),rgba(58,0,19,.22))]" />
          <div className="editorial-container relative">
            <div className="grid items-center gap-8 lg:grid-cols-[.86fr_1.25fr_.94fr] lg:gap-7">
              <div className="max-w-md">
                <span className="editorial-kicker !text-warm-peach">03  -  Our services</span>
                <div className="mt-8 flex items-center gap-4" aria-hidden="true"><span className="h-px w-24 bg-warm-peach/80" /><span className="h-3 w-3 rotate-45 border border-warm-peach bg-terracotta" /><span className="h-px w-24 bg-warm-peach/80" /></div>
                <h2 className="mt-8 font-heading text-5xl font-semibold leading-[.98] text-warm-ivory sm:text-6xl xl:text-7xl">Our <em className="text-terracotta">services</em></h2>
                <p className="mt-5 font-heading text-2xl italic leading-tight text-warm-peach sm:text-3xl">Making every event special</p>
                <div className="mt-7 h-px w-40 bg-terracotta" />
                <p className="mt-7 max-w-sm text-base leading-relaxed text-warm-ivory/85">From intimate gatherings to grand celebrations, we bring planning, styling and coordination together around your needs.</p>
                <ActionLink to={ROUTES.services} variant="primary" className="mt-9 !border-warm-peach !bg-warm-peach !text-royal-maroon hover:!bg-warm-ivory" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Explore Our Services</ActionLink>
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-[28rem]" aria-label="Event styling highlights">
                <ServiceHighlight image={roshanHighlight} alt="Indian wedding mandap" className="left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-[0.55rem] shadow-[0_22px_45px_rgba(15,0,8,.35)]" sizeClass="aspect-square w-[54%]" />
                <ServiceHighlight image={anubhavHighlight} alt="Colorful event decor" className="right-[2%] top-[3%] rounded-[1.2rem] border-4" sizeClass="aspect-square w-[31%]" />
                <ServiceHighlight image={haldiHighlight} alt="Haldi celebration details" className="bottom-[2%] right-[5%] rounded-[1.2rem] border-4" sizeClass="aspect-square w-[34%]" />
                <ServiceHighlight image={rajasthaniHighlight} alt="Rajasthani celebration setting" className="bottom-[9%] left-[4%] rounded-[1.1rem] border-4" sizeClass="aspect-square w-[27%]" />
                <ServiceHighlight image={amishHighlight} alt="Wedding celebration atmosphere" className="left-[17%] top-[8%] rounded-[1rem] border-4" sizeClass="aspect-square w-[22%]" />
              </div>

              <div className="space-y-4">{showcaseServices.map(([title, description, Icon, image]) => <ShowcaseServiceCard key={title} title={title} description={description} Icon={Icon} image={image} />)}</div>
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-4 border-t border-warm-peach/35 pt-8 text-center"><p className="font-heading text-2xl italic text-warm-peach sm:text-3xl">Let's create unforgettable moments together</p><ActionLink to={ROUTES.contact} variant="ghost" className="!border-warm-peach !text-warm-peach hover:!bg-warm-peach hover:!text-royal-maroon" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Start planning</ActionLink></div>
          </div>
        </section>

        <section id="work" className="editorial-container py-28"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="editorial-kicker">02  -  Portfolio</p><h2 className="mt-4 font-heading text-4xl font-semibold text-royal-maroon md:text-5xl">Our recent work</h2></div><ActionLink to={ROUTES.portfolio} variant="primary" className="mb-4" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>View Full Portfolio</ActionLink></div><div className="mt-12 grid auto-rows-[220px] gap-4 md:grid-cols-3">{HOME_RECENT_WORK.map((project, index) => <a href={ROUTES.portfolio} key={project[0]} className={`group relative overflow-hidden ${index === 0 ? "md:row-span-2" : ""} ${index === 3 ? "md:col-span-2" : ""}`}><img src={portfolioImage(project[0], project[4])} alt={project[0]} className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${project[0] === "Product Launch Event" ? "object-[center_42%]" : ""}`} /><div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(transparent,rgba(43,7,22,.92))] p-6 opacity-0 transition group-hover:opacity-100"><p className="editorial-kicker !text-warm-peach">{project[1]}</p><p className="mt-1 font-heading text-xl text-warm-ivory">{project[0]}</p><p className="text-sm text-warm-ivory/70">{project[3]}</p></div></a>)}</div></section>

        <section className="bg-warm-ivory py-24 text-deep-charcoal md:py-28"><div className="editorial-container grid items-center gap-14 lg:grid-cols-12"><div className="lg:col-span-4"><p className="editorial-kicker">04  -  Transformation</p><h2 className="mt-4 font-heading text-4xl font-semibold text-royal-maroon md:text-5xl">From empty hall to <em className="text-terracotta">grand stage</em></h2><p className="mt-4 text-deep-charcoal/70">Drag the handle to see how we reimagine a blank venue  -  lighting, florals, seating and story.</p></div><div className="lg:col-span-8"><BeforeAfterSlider beforeSrc={HOMEPAGE_MEDIA.transform.before} beforeAlt="Empty event venue" afterSrc={HOMEPAGE_MEDIA.transform.after} afterAlt="Finished event venue" beforeLabel="Before" afterLabel="After" ariaLabel="Compare event venue transformation" /></div></div></section>

        <VideoStorySection />

        <HomeTestimonialsSection testimonial={testimonial} testimonialIndex={testimonialIndex} onSelect={setTestimonialIndex} />

        <section className="relative overflow-hidden py-24 text-center text-warm-ivory"><img src={LOCAL_MEDIA.pageHeroes.contact} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" /><div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.52),rgba(0,0,0,.72))]" /><div className="editorial-container relative"><h2 className="font-heading text-4xl text-warm-ivory">Ready to bring your vision to life?</h2><p className="mt-3 text-warm-ivory/85">Let's create something extraordinary together.</p><ActionLink to={ROUTES.contact} variant="primary" className="mt-8 !bg-terracotta !text-deep-charcoal !border-terracotta hover:!bg-warm-peach">Schedule a Free Consultation</ActionLink></div></section>
      </div>
    </>
  );
}




