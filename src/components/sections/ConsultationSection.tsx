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
      className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg"
    >
      <RevealOnScroll className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-secondary">
            COMMISSION A CORRIDOR BRIEF
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Request a Technical Review
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Direct scheduling with our principal highway engineers for
            feasibility, geometric, or safety audit tenders.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-end"
        >
          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface">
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
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface">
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
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
          >
            Submit Request
          </button>
        </form>
      </RevealOnScroll>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="mt-gutter-md bg-light-secondary-container text-light-on-secondary-container rounded p-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <span className="font-body text-body-md">
            Consultation request logged for {agency}. Our principal highway
            engineer will reply to {email} within 24 hours.
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="w-6 h-6 shrink-0"
          >
            <circle cx="12" cy="12" r="9" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.5 12.5l2.5 2.5 4.5-5"
            />
          </svg>
        </div>
      )}
    </section>
  );
}
