"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 40
  );
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          "glass container-x flex items-center justify-between rounded-full py-3 pl-6 pr-3 transition-all duration-300",
          scrolled && "glass-strong"
        )}
      >
        <Link href="/" className="flex min-h-[44px] items-center gap-2.5">
          <span className="icon-badge">
            <i className="fa-solid fa-feather-pointed" aria-hidden />
          </span>
          <span className="font-display text-lg font-semibold">GrantCraft</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10",
                pathname === l.href ? "font-semibold text-primary" : "text-foreground/80"
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden sm:inline-flex">
            Get a Quote
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="glass inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-primary/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-l border-white/60 sm:max-w-sm"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
              }}
            >
              <SheetHeader>
                <SheetTitle className="font-display">GrantCraft Writing Co.</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-1">
                {navLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium hover:bg-primary/10",
                      pathname === l.href && "font-semibold text-primary"
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link href="/contact" className="btn-primary mt-4">
                  Get a Quote
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
