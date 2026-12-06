import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { ReferencePageHero } from "@/components/common/ReferencePageHero";
import { ActionLink } from "@/components/common/Button";
import { ROUTES } from "@/lib/routes";
import { LOCAL_MEDIA } from "@/lib/localMedia";
import { portfolioImage, REF_PORTFOLIO } from "@/data/reference";

const filters = ["All", "Corporate", "Weddings", "Social", "Private", "Brand Activations"];

const projectHighlights: Record<string, readonly string[]> = {
  "Corporate Tech Conference": ["Keynote stage and breakout halls", "Registration and attendee flow", "Live-streaming and AV coordination", "Two-day production schedule"],
  "Traditional Maharashtrian Wedding": ["Lakeside venue planning", "Paithani-inspired decor direction", "Marigold mandap styling", "Lavani evening and guest hospitality"],
  "50th Birthday Celebration": ["Golden-jubilee visual concept", "Retro Bollywood entertainment", "Garden dining and tasting menu", "Milestone memory details"],
  "Product Launch Event": ["Projection-mapping reveal", "Branded guest journey", "Choreographed lighting sequence", "Media and product display coordination"],
  "Engagement Ceremony": ["Mirrored ring ceremony stage", "Blush floral styling", "Guest seating and hospitality", "Sunset sangeet coordination"],
  "Annual Awards Night": ["Black-tie guest experience", "Cinematic award walk-ups", "Recognition stage and show cues", "Five-course dinner coordination"],
  "Team Building Retreat": ["Workshop and activity planning", "Adventure trail coordination", "Team challenge logistics", "Bonfire storytelling evening"],
  "Baby Shower": ["Godh bharai ritual flow", "Soft pastel styling", "Family games and activities", "Photography and dining coordination"],
  "Brand Pop-Up Experience": ["Immersive visitor journey", "Gamified sampling zone", "Influencer meetups", "High-volume guest flow management"],
  "Anniversary Celebration": ["Wedding-year recreation concept", "Memory-led decor details", "Dinner and live entertainment", "Guest hospitality and event flow"],
  "College Reunion": ["Campus-themed photo trail", "Alumni awards programme", "Cultural stage coordination", "Batch guest registration"],
  "Diwali Corporate Party": ["Diya and rangoli styling", "Festive bazaar experience", "Cultural entertainment", "Corporate guest hospitality"],
};

export function ReferencePortfolioPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<(typeof REF_PORTFOLIO)[number] | null>(null);
  const projects = REF_PORTFOLIO.filter((item) => filter === "All" || item[1] === filter);
  const selectedHighlights = selected ? projectHighlights[selected[0]] ?? [] : [];

  return <><ReferencePageHero image={LOCAL_MEDIA.pageHeroes.portfolio} eyebrow="Portfolio" title="Our work" subtitle="A showcase of memorable moments we've created." /><section className="editorial-container py-20"><div className="mb-12 flex flex-wrap justify-center gap-2">{filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${filter === item ? "border-royal-maroon bg-royal-maroon text-warm-ivory" : "border-deep-charcoal/20 text-deep-charcoal hover:border-terracotta hover:text-terracotta"}`}>{item}</button>)}</div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <button key={project[0]} type="button" onClick={() => setSelected(project)} className="group relative aspect-[4/5] overflow-hidden text-left"><img src={portfolioImage(project[0], project[4])} alt={project[0]} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(transparent,rgba(43,7,22,.92))] p-6"><p className="editorial-kicker !text-warm-peach">{project[1]}</p><p className="mt-1 font-heading text-xl text-warm-ivory">{project[0]}</p><p className="text-sm text-warm-ivory/70">{project[3]}</p></div></button>)}</div></section>{selected ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-deep-charcoal/90 p-4" role="dialog" aria-modal="true" aria-label={selected[0]} onClick={() => setSelected(null)}><article className="relative grid max-h-[90vh] w-full max-w-5xl overflow-auto bg-pure-white md:grid-cols-[1.05fr_.95fr]" onClick={(event) => event.stopPropagation()}><button type="button" onClick={() => setSelected(null)} aria-label="Close project" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-pure-white text-deep-charcoal shadow"><X className="h-5 w-5" aria-hidden="true" /></button><div className="relative min-h-72"><img src={portfolioImage(selected[0], selected[4])} alt={selected[0]} className="h-full min-h-72 w-full object-cover" /><span className="absolute bottom-5 left-5 rounded-full bg-royal-maroon/90 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-warm-peach">{selected[1]}</span></div><div className="p-8 md:p-10"><p className="editorial-kicker">Project detail</p><h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-royal-maroon">{selected[0]}</h2><p className="mt-5 leading-relaxed text-deep-charcoal/70">{selected[5]}</p><div className="mt-7 grid grid-cols-2 gap-3 border-y border-deep-charcoal/12 py-5"><div><p className="text-[0.65rem] font-semibold uppercase tracking-[.16em] text-deep-charcoal/45">Venue</p><p className="mt-1 text-sm font-medium text-deep-charcoal">{selected[3]}</p></div><div><p className="text-[0.65rem] font-semibold uppercase tracking-[.16em] text-deep-charcoal/45">Guest scale</p><p className="mt-1 text-sm font-medium text-deep-charcoal">{selected[2]}</p></div></div><div className="mt-6"><p className="text-xs font-semibold uppercase tracking-[.16em] text-terracotta">What we delivered</p><ul className="mt-3 space-y-2">{selectedHighlights.map((highlight) => <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-deep-charcoal/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-terracotta" />{highlight}</li>)}</ul></div><ActionLink to={`${ROUTES.contact}?portfolio=${encodeURIComponent(selected[0])}`} variant="primary" className="mt-8" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>Plan a similar event</ActionLink></div></article></div> : null}</>;
}
