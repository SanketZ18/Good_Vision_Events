import { Star } from "lucide-react";
import { ReferencePageHero } from "@/components/common/ReferencePageHero";
import { VideoStorySection } from "@/components/sections/VideoStorySection";
import { LOCAL_MEDIA } from "@/lib/localMedia";
import { refImage, REF_TESTIMONIALS } from "@/data/reference";

export function ReferenceTestimonialsPage() {
  return (
    <>
      <ReferencePageHero
        image={LOCAL_MEDIA.pageHeroes.testimonials}
        eyebrow="Testimonials"
        title={<>Client <em className="text-terracotta">love</em></>}
        subtitle="Hear the moments that made each celebration meaningful."
      />

      <section className="editorial-container columns-1 gap-6 py-28 md:columns-2 lg:columns-3">
        {REF_TESTIMONIALS.map(([quote, name, event, avatar], index) => (
          <article
            key={name}
            className={`mb-6 break-inside-avoid p-8 ${index % 3 === 1 ? "bg-royal-maroon text-warm-ivory" : "border border-deep-charcoal/12 bg-pure-white"}`}
          >
            <Star className="h-5 w-5 fill-terracotta text-terracotta" aria-hidden="true" />
            <p className={`mt-5 font-heading text-lg leading-relaxed ${index % 3 === 1 ? "text-warm-ivory" : "text-royal-maroon"}`}>
              “{quote}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src={refImage(avatar, 120)} alt="Customer portrait" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className={`text-sm font-semibold ${index % 3 === 1 ? "text-warm-ivory" : "text-royal-maroon"}`}>{name}</p>
                <p className="text-xs text-terracotta">{event}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <VideoStorySection />
    </>
  );
}
