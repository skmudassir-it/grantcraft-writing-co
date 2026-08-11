import type { Metadata } from "next";
import {
  CtaBand,
  FaqAccordion,
  FeaturesGrid,
  HeroSection,
  ServicesGrid,
  StatsStrip,
  TestimonialSlider,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Grant Writing Services That Win Funding",
  description:
    "GrantCraft Writing Co. writes grant proposals that win. Grant research, proposal development, editing, management, and fundraising strategy — 94% win rate, $48M+ secured for nonprofits.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GrantCraft Writing Co.",
  description:
    "Grant writing services for nonprofits — research, proposal development, editing, management, and fundraising strategy.",
  url: "https://grantcraft-writing-co.amsitservices.com",
  telephone: "+1-512-555-0148",
  email: "hello@grantcraftwriting.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "600 Congress Ave, Suite 1400",
    addressLocality: "Austin",
    addressRegion: "TX",
    postalCode: "78701",
    addressCountry: "US",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection
        badge="Grant Writing Services"
        title="We turn great missions into"
        highlight="funded projects"
        sub="GrantCraft Writing Co. helps nonprofits find the right funders, write proposals that stand out, and manage awards with confidence — so you can focus on the work that matters."
        image="/images/hero.jpg"
        imageAlt="A grant writer working on a proposal at a sunlit wooden desk"
      />
      <StatsStrip />
      <FeaturesGrid />
      <ServicesGrid />
      <TestimonialSlider />
      <FaqAccordion />
      <CtaBand />
    </>
  );
}
