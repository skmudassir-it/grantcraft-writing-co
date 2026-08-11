import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, Reveal } from "@/components/sections";
import { QuoteForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent grant writing pricing: project-based proposals from $2,900, growth retainers from $1,900/month, and full-service partnership scopes.",
};

const tiers = [
  {
    name: "Project-Based",
    price: "$2,900",
    unit: "per proposal",
    tagline: "Perfect for a single, well-scoped proposal with a clear deadline.",
    features: [
      "One complete proposal package",
      "Funder-fit review included",
      "Full budget narrative",
      "Two revision rounds",
      "Submission-ready files",
    ],
    featured: false,
  },
  {
    name: "Growth Retainer",
    price: "$1,900",
    unit: "per month",
    tagline: "Ongoing research and writing, month to month, no long-term contract.",
    features: [
      "2–3 proposals per quarter",
      "Prospect research & shortlists",
      "Priority scheduling",
      "Quarterly strategy calls",
      "Reporting support included",
    ],
    featured: true,
  },
  {
    name: "Full-Service Partner",
    price: "Custom",
    unit: "annual scope",
    tagline: "An embedded development team, without the headcount.",
    features: [
      "Unlimited proposal support",
      "Foundation & corporate relations",
      "Full grant management",
      "Compliance & budget audits",
      "Board-ready reporting",
    ],
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Pricing"
        title="Transparent pricing,"
        highlight="no surprises"
        sub="Fixed quotes, flat rates, and zero hidden fees. Pick the engagement that fits your pipeline — or ask us for a custom scope."
        image="/images/pricing.jpg"
        imageAlt="A consultant reviewing pricing documents at a bright desk"
      />
      <section className="section-pad">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div
                className={`glass glass-hover flex h-full flex-col rounded-3xl p-8 ${
                  t.featured ? "shadow-[0_20px_60px_rgba(212,160,23,0.2)] ring-2 ring-[#d4a017]" : ""
                }`}
              >
                {t.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-[#d4a017] px-3 py-1 text-xs font-bold text-[#33240a]">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-semibold">{t.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{t.tagline}</p>
                <p className="font-display mt-6 text-4xl font-semibold text-primary">
                  {t.price}{" "}
                  <span className="text-base font-normal text-muted-foreground">{t.unit}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <i className="fa-solid fa-circle-check mt-0.5 text-[#0f6b4f]" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`${t.featured ? "btn-primary" : "btn-secondary"} mt-8 w-full`}
                >
                  {t.featured ? "Start Today" : "Get Started"}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="eyebrow">Free quote</span>
              <h2 className="font-display mt-3 text-3xl font-semibold md:text-4xl">
                Tell us about your project
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Share a few details and we&apos;ll send a fixed, itemized quote within one business
                day. No obligation, no pushy sales calls.
              </p>
              <div className="glass mt-8 space-y-4 rounded-3xl p-6">
                <p className="flex items-center gap-3">
                  <i className="fa-solid fa-clock text-[#0f6b4f]" aria-hidden />
                  Response within 1 business day
                </p>
                <p className="flex items-center gap-3">
                  <i className="fa-solid fa-shield-halved text-[#0f6b4f]" aria-hidden />
                  Fixed quotes — no hourly billing surprises
                </p>
                <p className="flex items-center gap-3">
                  <i className="fa-solid fa-circle-check text-[#0f6b4f]" aria-hidden />
                  Free 30-minute discovery call
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
