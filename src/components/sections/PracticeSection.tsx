import Image from "next/image";
import { PRACTICE_CONTENT } from "@/data/corridors";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function PracticeSection() {
  return (
    <section
      id="practice"
      className="bg-light-secondary-container text-light-on-secondary-container py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <RevealOnScroll className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase text-light-on-secondary-container">
            {PRACTICE_CONTENT.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-secondary-container text-balance">
            {PRACTICE_CONTENT.headline}
          </h2>
          <p className="font-body text-body-md text-light-on-secondary-container text-pretty">
            {PRACTICE_CONTENT.description}
          </p>
          <ul className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
            {PRACTICE_CONTENT.pillars.map((pillar) => (
              <li
                key={pillar.code}
                className="font-label text-label-md uppercase tabular-nums"
              >
                {pillar.code} · {pillar.title}
              </li>
            ))}
          </ul>
        </RevealOnScroll>

        <RevealOnScroll className="lg:col-span-7 grid grid-cols-12 gap-gutter-lg items-center">
          <div className="relative col-span-7 aspect-[4/3] overflow-hidden rounded bg-light-surface-container">
            <Image
              src={PRACTICE_CONTENT.images.primary.src}
              alt={PRACTICE_CONTENT.images.primary.alt}
              fill
              sizes="(max-width: 1024px) 58vw, 33vw"
              className="object-cover transition-transform duration-media-reveal ease-media-reveal hover:scale-105"
            />
          </div>
          <div className="relative col-span-5 aspect-[3/4] overflow-hidden rounded bg-light-surface-container">
            <Image
              src={PRACTICE_CONTENT.images.secondary.src}
              alt={PRACTICE_CONTENT.images.secondary.alt}
              fill
              sizes="(max-width: 1024px) 42vw, 24vw"
              className="object-cover transition-transform duration-media-reveal ease-media-reveal hover:scale-105"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
