import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, FeaturesGrid, PageHero, Reveal, StatsStrip } from "@/components/sections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GrantCraft Writing Co. is a senior grant writing studio in Austin, TX — 12 years, 220+ awards, and $48M+ secured for nonprofits across the country.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About GrantCraft"
        title="A writing studio built for"
        highlight="funders and founders"
        sub="We're a team of senior grant writers, researchers, and strategists who believe great missions deserve great proposals."
        image="/images/about.jpg"
        imageAlt="The GrantCraft team collaborating around a table in a bright office"
      />
      <section className="section-pad">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-[2rem] p-2">
              <Image
                src="/images/about.jpg"
                alt="GrantCraft team at work"
                width={1344}
                height={768}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full rounded-[1.6rem] object-cover"
              />
            </div>
          </Reveal>
          <div className="space-y-5">
            <Reveal>
              <span className="eyebrow">Our story</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl font-semibold md:text-4xl">
                Ten years turning missions into funded reality
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="leading-relaxed text-foreground/80">
                GrantCraft started in 2014 with a single observation: the best nonprofits in
                America were losing grants to better proposals, not better programs. We built a
                studio that pairs senior writers with real funder intelligence — and the results
                speak for themselves.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="leading-relaxed text-foreground/80">
                Today our team of eleven has helped more than 200 organizations secure over $48
                million in funding — from community gardens to national health initiatives. Every
                proposal we write is crafted by a senior specialist, reviewed twice, and delivered
                early.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <p className="leading-relaxed text-foreground/80">
                We work on a simple promise: your mission deserves a fair shot. Let us write the
                case that gets it funded.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <FeaturesGrid />
      <StatsStrip />
      <CtaBand />
    </>
  );
}
