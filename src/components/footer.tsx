import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { navLinks, services } from "@/lib/data";

const companyLinks = navLinks.filter((l) => l.href !== "/");

const socials = [
  { icon: "fa-brands fa-linkedin-in", label: "LinkedIn", href: "https://linkedin.com" },
  { icon: "fa-brands fa-x-twitter", label: "X (Twitter)", href: "https://x.com" },
  { icon: "fa-brands fa-instagram", label: "Instagram", href: "https://instagram.com" },
  { icon: "fa-brands fa-facebook-f", label: "Facebook", href: "https://facebook.com" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 px-4 pb-6 pt-12">
      <div className="container-x glass rounded-[2rem] px-8 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="icon-badge">
                <i className="fa-solid fa-feather-pointed" aria-hidden />
              </span>
              <span className="font-display text-lg font-semibold">GrantCraft</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Grant writing services that help nonprofits secure, manage, and renew the funding
              behind their missions.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  <i className={s.icon} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot mt-0.5 text-primary" aria-hidden />
                <span>
                  600 Congress Ave, Suite 1400
                  <br />
                  Austin, TX 78701
                </span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-envelope text-primary" aria-hidden />
                <a href="mailto:hello@grantcraftwriting.com" className="hover:text-primary">
                  hello@grantcraftwriting.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-primary" aria-hidden />
                <a href="tel:+15125550148" className="hover:text-primary">
                  +1 (512) 555-0148
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary/10" />
        <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} GrantCraft Writing Co. All rights reserved.</p>
          <p>Crafted with care in Austin, TX</p>
        </div>
      </div>
    </footer>
  );
}
