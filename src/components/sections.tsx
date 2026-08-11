"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { features, faqs, services, stats, testimonials } from "@/lib/data";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

type HeroProps = {
  badge: string;
  title: string;
  highlight: string;
  sub: string;
  image: string;
  imageAlt: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  children?: ReactNode;
};

export function HeroSection({
  badge,
  title,
  highlight,
  sub,
  image,
  imageAlt,
  primaryHref = "/contact",
  primaryLabel = "Get a Free Quote",
  secondaryHref = "/services",
  secondaryLabel = "Explore Services",
  children,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="eyebrow">{badge}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.1] md:text-5xl lg:text-6xl">
              {title} <span className="text-gradient">{highlight}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{sub}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={primaryHref} className="btn-primary">
                {primaryLabel}
              </Link>
              <Link href={secondaryHref} className="btn-secondary">
                {secondaryLabel}
              </Link>
            </div>
          </Reveal>
          {children}
        </div>
        <Reveal delay={0.2}>
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-[#d4a017]/20 blur-2xl"
            />
            <div className="glass relative overflow-hidden rounded-[2rem] p-2">
              <Image
                src={image}
                alt={imageAlt}
                width={1344}
                height={768}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full rounded-[1.6rem] object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PageHero({
  badge,
  title,
  highlight,
  sub,
  image,
  imageAlt,
  primaryHref = "/contact",
  primaryLabel = "Get a Free Quote",
  secondaryHref = "/services",
  secondaryLabel = "Explore Services",
}: HeroProps) {
  return (
    <section className="relative overflow-hidden pb-10 pt-32 md:pb-16 md:pt-40">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="eyebrow">{badge}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display mt-3 text-3xl font-semibold leading-tight md:text-5xl">
              {title} <span className="text-gradient">{highlight}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{sub}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href={primaryHref} className="btn-primary">
                {primaryLabel}
              </Link>
              <Link href={secondaryHref} className="btn-secondary">
                {secondaryLabel}
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="glass relative overflow-hidden rounded-[1.8rem] p-2">
            <Image
              src={image}
              alt={imageAlt}
              width={1344}
              height={768}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="h-auto max-h-[320px] w-full rounded-[1.4rem] object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function StatsStrip() {
  return (
    <section className="section-pad pt-0">
      <div className="container-x">
        <Reveal>
          <div className="glass grid grid-cols-2 gap-6 rounded-[2rem] px-6 py-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-semibold text-primary md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FeaturesGrid() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Why GrantCraft</span>
          <h2 className="font-display mt-3 text-3xl font-semibold md:text-4xl">
            A writing partner, not just a vendor
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We combine senior writing talent with funder intelligence to move your proposals to the
            top of the pile.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="glass glass-hover h-full rounded-3xl p-7">
                <span className="icon-badge">
                  <i className={f.icon} aria-hidden />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we do</span>
          <h2 className="font-display mt-3 text-3xl font-semibold md:text-4xl">
            Grant services that win
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Seven specialized services covering the full grant lifecycle — from first prospect to
            final report.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/services/${s.slug}`}
                className="glass glass-hover group flex h-full flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    width={1344}
                    height={768}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3">
                    <span className="icon-badge icon-badge-gold">
                      <i className={s.icon} aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-snug">{s.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more{" "}
                    <i
                      className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="eyebrow">Client stories</span>
            <h2 className="font-display mt-3 text-3xl font-semibold md:text-4xl">
              Funders said yes — here&apos;s who we helped
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={prev}
              disabled={!canPrev}
              aria-label="Previous testimonials"
              className="glass flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-primary/10 disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={!canNext}
              aria-label="Next testimonials"
              className="glass flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-primary/10 disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="embla -mx-3 mt-10">
            <div className="embla__container" ref={emblaRef}>
              {testimonials.map((t) => (
                <div className="embla__slide" key={t.name}>
                  <Card className="glass glass-hover h-full rounded-3xl">
                    <CardContent className="flex h-full flex-col p-7">
                      <i className="fa-solid fa-quote-left text-2xl text-[#d4a017]" aria-hidden />
                      <p className="mt-4 flex-1 leading-relaxed text-foreground/85">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="mt-6 border-t border-primary/10 pt-5">
                        <p className="font-semibold">{t.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {t.role}, {t.org}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqAccordion() {
  const [openItems, setOpenItems] = useState<string[]>(["item-0"]);
  const handleAccordionChange = useCallback((value: string[]) => {
    setOpenItems(value.length > 1 ? [value[value.length - 1]] : value);
  }, []);

  return (
    <section className="section-pad">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="font-display mt-3 text-3xl font-semibold md:text-4xl">
              Questions, answered
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything nonprofits ask before hiring a grant writer. Still curious?{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Talk to us
              </Link>
              .
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion value={openItems} onValueChange={handleAccordionChange} className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="glass mb-3 rounded-2xl border-0 px-6"
              >
                <AccordionTrigger className="py-5 text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0f6b4f] to-[#0d5a42] px-8 py-16 text-center md:px-16">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d4a017]/25 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
                Ready to fund your mission?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
                Tell us about your next program. We&apos;ll map the funders, draft the proposal, and
                get it out the door — on time.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-gold">
                  Get a Free Quote
                </Link>
                <Link href="/pricing" className="btn-glass-light">
                  See Pricing
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
