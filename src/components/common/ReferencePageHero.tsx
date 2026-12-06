import type { ReactNode } from "react";
import { refImage } from "@/data/reference";

export interface ReferencePageHeroProps {
  image?: string;
  imageOverlay?: string;
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
}

export function ReferencePageHero({ image, imageOverlay = "bg-[linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.78))]", eyebrow, title, subtitle }: ReferencePageHeroProps) {
  return (
    <section data-motion-static className="relative flex min-h-[62vh] items-end overflow-hidden bg-deep-charcoal">
      {image ? <>
        <img src={refImage(image, 1536)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className={`absolute inset-0 ${imageOverlay}`} />
      </> : <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(173,77,47,.35),transparent_32%),linear-gradient(135deg,#681c2b,#352a29_58%,#173d35)]" />}
      <div data-page-intro className="editorial-container relative w-full pb-16 pt-40">
        <p className="editorial-kicker !text-warm-peach">{eyebrow}</p>
        <h1 className="mt-4 max-w-5xl font-heading text-5xl font-semibold leading-tight text-warm-ivory md:text-7xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-warm-ivory/80">{subtitle}</p>
      </div>
    </section>
  );
}
