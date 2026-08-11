import type { Metadata } from "next";
import { CtaBand, PageHero, ServicesGrid } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Seven specialized grant services covering the full funding lifecycle — prospect research, proposal writing, editing, management, fundraising strategy, relations, and compliance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Every service your funding pipeline needs,"
        highlight="under one roof"
        sub="From the first prospect search to the final compliance report, GrantCraft covers the full grant lifecycle with senior specialists at every step."
        image="/images/services.jpg"
        imageAlt="Bound grant proposal documents with a fountain pen on a desk"
      />
      <ServicesGrid />
      <CtaBand />
    </>
  );
}
