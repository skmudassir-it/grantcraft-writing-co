import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import { CtaBand, PageHero, Reveal } from "@/components/sections";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.short };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        badge="Our Services"
        title={service.title}
        highlight="that wins"
        sub={service.short}
        image={service.image}
        imageAlt={`${service.title} at GrantCraft Writing Co.`}
        primaryHref="/contact"
        primaryLabel="Get a Quote"
        secondaryHref="/pricing"
        secondaryLabel="See Pricing"
      />
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {service.description.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-foreground/80">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="glass rounded-3xl p-8">
                <h2 className="font-display text-2xl font-semibold">What&apos;s included</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <i className="fa-solid fa-circle-check mt-1 text-[#0f6b4f]" aria-hidden />
                      <span className="text-foreground/85">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="glass overflow-hidden rounded-3xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={1344}
                  height={768}
                  className="h-44 w-full object-cover"
                />
                <div className="p-6">
                  <span className="icon-badge">
                    <i className={service.icon} aria-hidden />
                  </span>
                  <h3 className="font-display mt-4 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{service.short}</p>
                  <Link href="/contact" className="btn-primary mt-6 w-full">
                    Start This Service
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="glass rounded-3xl p-6">
                <h3 className="font-display text-lg font-semibold">Related services</h3>
                <div className="mt-4 flex flex-col gap-2">
                  {others.slice(0, 4).map((o) => (
                    <Link
                      key={o.slug}
                      href={`/services/${o.slug}`}
                      className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <i className={`${o.icon} w-5 text-[#0f6b4f]`} aria-hidden />
                      {o.title}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
