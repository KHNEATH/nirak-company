import Link from "next/link";
import { PRACTICE_SECTORS, type SectorItem } from "@/data/corridors";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

function SectorLineArt({ icon }: { icon: SectorItem["icon"] }) {
  switch (icon) {
    case "alignment":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 150"
          fill="none"
          className="w-full h-40 text-dohwa-ink"
        >
          <path
            d="M14 118c34-34 62-56 96-56s62 22 96 42"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            opacity="0.45"
          />
          <path
            d="M14 96c38-42 74-64 110-58 34 6 58 28 82 44"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.6"
          />
          <path
            d="M20 126C62 96 92 40 132 42c36 2 52 40 72 62"
            stroke="#004442"
            strokeWidth="2"
          />
          <circle cx="66" cy="84" r="3.5" fill="#004442" />
          <circle cx="132" cy="42" r="3.5" fill="#004442" />
          <circle cx="182" cy="80" r="3.5" fill="#004442" />
          <path
            d="M66 84v44M132 42v86M182 80v48M14 128h192"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.35"
          />
        </svg>
      );
    case "interchange":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 150"
          fill="none"
          className="w-full h-40 text-dohwa-ink"
        >
          <path
            d="M16 75h188M110 18v114"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M52 75c0-32 26-58 58-58M168 75c0 32-26 58-58 58"
            stroke="#004442"
            strokeWidth="1.8"
          />
          <path
            d="M110 42c18 0 33 15 33 33s-15 33-33 33-33-15-33-33 15-33 33-33Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M16 67h188M16 83h188"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.4"
          />
          <circle cx="110" cy="75" r="4" fill="#004442" />
        </svg>
      );
    case "pavement":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 150"
          fill="none"
          className="w-full h-40 text-dohwa-ink"
        >
          <polygon
            points="32,44 188,44 170,64 14,64"
            stroke="#004442"
            strokeWidth="1.8"
          />
          <polygon
            points="14,64 170,64 170,84 14,84"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <polygon
            points="14,84 170,84 170,108 14,108"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <path
            d="M170 64l18-20v64l-18 20M14 108h156v20H14z"
            stroke="currentColor"
            strokeWidth="1.1"
            opacity="0.5"
          />
          <path
            d="M52 24v16M102 24v16M152 24v16"
            stroke="#004442"
            strokeWidth="1.3"
          />
          <path
            d="M48 35l4 5 4-5M98 35l4 5 4-5M148 35l4 5 4-5"
            stroke="#004442"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "safety":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 150"
          fill="none"
          className="w-full h-40 text-dohwa-ink"
        >
          <path
            d="M36 126L88 30h44l52 96"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M110 30v96"
            stroke="#004442"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="110"
            cy="74"
            r="30"
            stroke="#004442"
            strokeWidth="1.6"
          />
          <circle
            cx="110"
            cy="74"
            r="46"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.45"
          />
          <path
            d="M98 74l8 8 16-16"
            stroke="#004442"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      );
  }
}

export function PracticeSection() {
  return (
    <section
      id="practice"
      className="relative bg-dohwa-ice text-dohwa-ink pt-24 lg:pt-32 pb-24 lg:pb-28"
    >
      <VerticalRailLabel index="01" label="PRACTICE SECTORS" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12">
        <SectionHeader
          eyebrow="CORE ENGINEERING DISCIPLINES"
          title="PRACTICE"
          tracked
          description="Every highway commission combines high-density LiDAR terrain modeling, free-flow grade separation, and 50-year structural pavement stewardship."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {PRACTICE_SECTORS.map((sector) => (
            <RevealOnScroll
              key={sector.id}
              className="group flex flex-col justify-between gap-6 border-t border-dohwa-divider-blue pt-8"
            >
              <div className="flex flex-col gap-5">
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                  <SectorLineArt icon={sector.icon} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-normal tracking-[0.02em] text-dohwa-muted">
                    {sector.kicker}
                  </span>
                  <Link
                    href={sector.href}
                    className="inline-flex items-center justify-between gap-3 text-[24px] lg:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-dohwa-green group-hover:text-dohwa-green-dark transition-colors"
                  >
                    <span>{sector.title}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                    >
                      <path
                        strokeLinecap="square"
                        d="M4 10h12M11 5l5 5-5 5"
                      />
                    </svg>
                  </Link>
                </div>
              </div>

              <ul className="flex flex-col gap-2.5 pt-2">
                {sector.disciplines.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[16px] font-light leading-[1.5] text-dohwa-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-dohwa-ink shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
