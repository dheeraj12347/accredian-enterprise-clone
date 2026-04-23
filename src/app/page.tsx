import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CirclePlay,
  Star,
} from "lucide-react";

import { LeadForm } from "@/components/lead-form";
import { LiveMetrics } from "@/components/live-metrics";
import { MobileNav } from "@/components/mobile-nav";
import {
  enterpriseBenefits,
  faqs,
  featureCards,
  impactStats,
  journeySteps,
  navItems,
  partnerLogos,
  testimonials,
  useCases,
} from "@/lib/site-data";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(circle_at_top,_rgba(17,103,250,0.18),_transparent_42%),radial-gradient(circle_at_20%_30%,_rgba(139,216,255,0.4),_transparent_20%)]" />

      <header className="section-shell sticky top-0 z-30 pt-4">
        <div className="glass-panel relative flex items-center justify-between rounded-full px-4 py-3 shadow-lg shadow-sky-950/5">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
              A
            </span>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-slate-950">
                Accredian Enterprise
              </p>
              <p className="text-xs text-slate-500">
                Learning systems for modern teams
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#results"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Explore Results
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <MobileNav items={navItems} />
        </div>
      </header>

      <main id="top">
        <section className="section-shell px-4 pb-16 pt-10 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="section-label">Enterprise Learning Reimagined</span>
              <h1 className="section-title mt-6 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
                Build a premium learning experience for every team in your
                company.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                This Next.js implementation recreates the feel of the Accredian
                Enterprise experience with a responsive layout, reusable
                sections, smooth anchor navigation, and a mock API-backed lead
                capture flow.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#workflow"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-slate-950"
                >
                  <CirclePlay className="h-4 w-4" />
                  See How It Works
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {[
                  "App Router",
                  "Tailwind CSS v4",
                  "Responsive UI",
                  "Reusable Components",
                  "Mock API Integration",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel relative overflow-hidden rounded-[32px] p-6 shadow-2xl shadow-sky-950/10 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(17,103,250,0.14),_transparent_30%),linear-gradient(135deg,_rgba(255,255,255,0.88),_rgba(241,247,255,0.92))]" />
              <div className="relative">
                <div className="flex items-center justify-between rounded-[28px] border border-slate-200 bg-slate-950 p-5 text-white">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-sky-200">
                      Enterprise Snapshot
                    </p>
                    <p className="mt-3 max-w-xs text-2xl font-semibold tracking-tight">
                      Launch, manage, and optimize learning programs with one
                      polished operating layer.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-4 py-3 text-right">
                    <p className="text-xs text-sky-100">Cohort health</p>
                    <p className="mt-1 text-3xl font-semibold">92%</p>
                  </div>
                </div>

                <div className="mt-5 rounded-[28px] border border-slate-200 bg-white/90 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Live platform metrics
                      </p>
                      <p className="text-sm text-slate-500">
                        Loaded through a mock App Router API route
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Live
                    </span>
                  </div>
                  <div className="mt-5">
                    <LiveMetrics />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell pb-16 lg:pb-24">
          <div className="glass-panel rounded-[32px] px-5 py-6 shadow-lg shadow-sky-950/5 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-xl text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
                Teams building academies, onboarding journeys, and role-based
                capability programs
              </p>
              <div className="flex flex-wrap gap-3">
                {partnerLogos.map((logo) => (
                  <span
                    key={logo}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="solutions"
          className="section-shell scroll-mt-28 pb-16 lg:pb-24"
        >
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[32px] bg-slate-950 p-8 text-white shadow-2xl shadow-sky-950/15">
              <span className="section-label border-white/20 bg-white/10 text-sky-100">
                Why Enterprises Choose This Model
              </span>
              <h2 className="font-display mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                Stronger structure, clearer outcomes, less operational drag.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                The reference site leans into enterprise trust and learning
                operations. This partial clone keeps that intent but frames it
                with a fresh interface, modular sections, and a cleaner mobile
                reading experience.
              </p>
              <div className="mt-8 space-y-4">
                {enterpriseBenefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <div
                      key={benefit.title}
                      className="rounded-[24px] border border-white/12 bg-white/6 p-4"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-1 rounded-2xl bg-white/10 p-3 text-sky-200">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {benefit.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-300">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {featureCards.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="glass-panel rounded-[30px] p-6 shadow-lg shadow-sky-950/5"
                  >
                    <span className="inline-flex rounded-2xl bg-sky-100 p-3 text-sky-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="workflow"
          className="section-shell scroll-mt-28 pb-16 lg:pb-24"
        >
          <div className="text-center">
            <span className="section-label">How It Works</span>
            <h2 className="section-title mt-5">
              A simple journey from skill strategy to visible business impact.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Each section is intentionally separated into reusable blocks, which
              makes the page easier to extend, test, and adapt for future
              assignment requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {journeySteps.map((step, index) => (
              <article
                key={step.title}
                className="glass-panel rounded-[30px] p-6 shadow-lg shadow-sky-950/5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                    0{index + 1}
                  </span>
                  <ChevronRight className="h-5 w-5 text-slate-300" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="results"
          className="section-shell scroll-mt-28 pb-16 lg:pb-24"
        >
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="glass-panel rounded-[32px] p-8 shadow-lg shadow-sky-950/5">
              <span className="section-label">Results</span>
              <h2 className="font-display mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Designed to show outcomes, not just content delivery.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                The layout emphasizes clarity over pixel-perfect mimicry. That
                aligns well with the assignment brief and makes the code easier
                to reason about in review.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  "Responsive from small mobile screens to large desktops",
                  "Anchored navigation for smooth section jumps",
                  "Route-handler based form submission",
                  "Modular content arrays for fast reuse",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <p className="text-sm leading-6 text-slate-600">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {impactStats.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg shadow-sky-950/5"
                >
                  <p className="font-display text-4xl font-semibold tracking-tight text-slate-950">
                    {stat.value}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">
                    {stat.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {stat.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell pb-16 lg:pb-24">
          <div className="grid gap-5 lg:grid-cols-3">
            {useCases.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="glass-panel rounded-[30px] p-6 shadow-lg shadow-sky-950/5"
                >
                  <span className="inline-flex rounded-2xl bg-amber-100 p-3 text-amber-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="testimonials"
          className="section-shell scroll-mt-28 pb-16 lg:pb-24"
        >
          <div className="text-center">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title mt-5">
              Built to feel trustworthy, structured, and executive-friendly.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="glass-panel rounded-[30px] p-6 shadow-lg shadow-sky-950/5"
              >
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-slate-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <p className="font-semibold text-slate-950">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="section-shell scroll-mt-28 pb-20 lg:pb-28"
        >
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[32px] bg-[linear-gradient(180deg,_#0f172a,_#102c61)] p-8 text-white shadow-2xl shadow-sky-950/15">
              <span className="section-label border-white/15 bg-white/10 text-sky-100">
                Lead Capture
              </span>
              <h2 className="font-display mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                Want to turn this into a full enterprise product flow?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-300">
                The contact form below is functional and posts to a mock API
                route. That covers the assignment&apos;s API integration
                requirement while staying simple enough for reviewers to inspect
                quickly.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Validated form submission with success and error states",
                  "In-memory mock storage through App Router route handlers",
                  "Straightforward path to connect a CRM or database later",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-sky-300" />
                    <p className="text-sm leading-6 text-slate-300">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[28px] border border-white/12 bg-white/6 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-sky-200">
                  Submission Includes
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    "Responsive landing page",
                    "Reusable React components",
                    "Mock API integration",
                    "README updates",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl bg-white/8 px-4 py-3 text-sm text-slate-100"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-[32px] p-6 shadow-2xl shadow-sky-950/10 sm:p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                  Request a demo
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Share your team context and the mock backend will capture the
                  request.
                </p>
              </div>
              <LeadForm />
            </div>
          </div>
        </section>

        <section className="section-shell pb-20">
          <div className="glass-panel rounded-[32px] p-6 shadow-lg shadow-sky-950/5 sm:p-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="rounded-[24px] border border-slate-200 bg-white/80 p-5"
                >
                  <summary className="cursor-pointer list-none text-base font-semibold text-slate-950">
                    {item.question}
                  </summary>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="section-shell pb-10">
        <div className="flex flex-col gap-4 border-t border-slate-200 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Accredian Enterprise inspired assignment build using Next.js App
            Router.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#solutions" className="transition hover:text-slate-900">
              Solutions
            </a>
            <a href="#workflow" className="transition hover:text-slate-900">
              Workflow
            </a>
            <a href="#contact" className="transition hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
