"use client";

import { useState, type FormEvent } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function ConsultationSection() {
  const [agency, setAgency] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="consultation"
      className="bg-white text-dohwa-ink py-20 lg:py-28"
    >
      <div className="max-w-[1312px] mx-auto px-5 lg:px-12">
        <RevealOnScroll className="bg-dohwa-surface-tint border border-dohwa-border border-l-4 border-l-dohwa-green p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-dohwa-green">
              COMMISSION A CORRIDOR BRIEF
            </span>
            <h2 className="text-[28px] lg:text-[36px] font-normal leading-[1.2] tracking-[-0.02em] text-dohwa-ink">
              Request a Technical Review
            </h2>
            <p className="text-[16px] font-light leading-[1.6] text-dohwa-muted">
              Direct scheduling with our principal highway engineers for
              feasibility, geometric, or safety audit tenders.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-5 items-end"
          >
            <label className="flex flex-col gap-2">
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-dohwa-ink">
                Agency / Firm
              </span>
              <input
                type="text"
                required
                value={agency}
                onChange={(event) => {
                  setAgency(event.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Highway Authority"
                className="w-full border border-dohwa-border bg-white px-4 py-3.5 text-[15px] font-normal text-dohwa-ink placeholder:text-dohwa-rail focus:border-dohwa-green focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-dohwa-ink">
                Work Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="lead@agency.gov"
                className="w-full border border-dohwa-border bg-white px-4 py-3.5 text-[15px] font-normal text-dohwa-ink placeholder:text-dohwa-rail focus:border-dohwa-green focus:outline-none transition-colors"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-dohwa-green text-white px-7 py-3.5 text-[15px] font-medium tracking-[0.02em] transition-colors duration-300 hover:bg-dohwa-green-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-dohwa-green cursor-pointer"
            >
              Submit Request
            </button>
          </form>
        </RevealOnScroll>

        {submitted && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 bg-dohwa-ice border-l-4 border-dohwa-green text-dohwa-ink p-5 flex items-center justify-between gap-4"
          >
            <span className="text-[15px] font-normal">
              Consultation request logged for <strong>{agency}</strong>. Our
              principal highway engineer will reply to{" "}
              <strong>{email}</strong> within 24 hours.
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="w-6 h-6 shrink-0 text-dohwa-green"
            >
              <circle cx="12" cy="12" r="9" />
              <path
                strokeLinecap="square"
                d="M8.5 12.5l2.5 2.5 4.5-5"
              />
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}
