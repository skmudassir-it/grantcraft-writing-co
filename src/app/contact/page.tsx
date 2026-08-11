import type { Metadata } from "next";
import { CtaBand, PageHero, Reveal } from "@/components/sections";
import { ContactForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact GrantCraft Writing Co. for a free quote — hello@grantcraftwriting.com, +1 (512) 555-0148, Austin TX. We reply within one business day.",
};

const contactItems = [
  {
    icon: "fa-solid fa-location-dot",
    title: "Visit",
    lines: ["600 Congress Ave, Suite 1400", "Austin, TX 78701"],
  },
  { icon: "fa-solid fa-envelope", title: "Email", lines: ["hello@grantcraftwriting.com"] },
  { icon: "fa-solid fa-phone", title: "Call", lines: ["+1 (512) 555-0148"] },
  { icon: "fa-solid fa-clock", title: "Hours", lines: ["Mon–Fri, 9am–6pm CT"] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact"
        title="Let&apos;s talk about"
        highlight="your next grant"
        sub="Tell us where your organization is headed — we&apos;ll tell you exactly how we can help you get there."
        image="/images/cta.jpg"
        imageAlt="A fountain pen resting on a bound proposal document"
        primaryHref="#contact-form"
        primaryLabel="Jump to the Form"
        secondaryHref="/pricing"
        secondaryLabel="See Pricing"
      />
      <section className="section-pad" id="contact-form">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-5">
              <span className="eyebrow">Get in touch</span>
              <h2 className="font-display text-3xl font-semibold md:text-4xl">
                We reply within one business day
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {contactItems.map((c) => (
                  <div key={c.title} className="glass rounded-2xl p-5">
                    <span className="icon-badge icon-badge-gold">
                      <i className={c.icon} aria-hidden />
                    </span>
                    <h3 className="mt-4 font-semibold">{c.title}</h3>
                    {c.lines.map((l) => (
                      <p key={l} className="mt-1 text-sm text-muted-foreground">
                        {l}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
