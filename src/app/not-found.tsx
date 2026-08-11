import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 pb-16 pt-32">
      <div className="glass w-full max-w-xl rounded-[2rem] p-10 text-center">
        <p className="text-gradient font-display text-7xl font-semibold">404</p>
        <h1 className="font-display mt-4 text-2xl font-semibold md:text-3xl">
          This page wandered off the trail
        </h1>
        <p className="mt-3 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
          on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
