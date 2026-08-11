import type { Metadata } from "next";
import Image from "next/image";
import { projects } from "@/lib/data";
import { CtaBand, PageHero, Reveal, TestimonialSlider } from "@/components/sections";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Recent grants GrantCraft Writing Co. helped win — capital campaigns, program grants, and multi-year operating support for nonprofits.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        badge="Recent Wins"
        title="Grants we"
        highlight="helped win"
        sub="A few of the awards our clients secured with proposals written, reviewed, and managed by the GrantCraft team."
        image="/images/project-1.jpg"
        imageAlt="A community garden in warm morning light"
      />
      <section className="section-pad">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="glass glass-hover flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative h-52">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="glass-strong absolute left-4 top-4 rounded-full px-4 py-1.5 text-sm font-bold text-primary">
                    {p.amount}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#d4a017]">
                    {p.org}
                  </p>
                  <h2 className="font-display mt-2 text-xl font-semibold">{p.title}</h2>
                  <p className="mt-1 text-sm font-medium text-primary">{p.result}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <TestimonialSlider />
      <CtaBand />
    </>
  );
}
