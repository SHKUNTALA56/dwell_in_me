import Link from "next/link";
import { Camera, Mail, PlayCircle } from "lucide-react";
import { navItems } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-5 grid h-16 w-16 place-items-center rounded-full border border-primary-foreground/25">
            <span className="font-serif text-2xl">D</span>
          </div>

          <p className="max-w-sm font-serif text-2xl leading-tight">
            Helping believers dwell in God’s truth through biblical teaching,
            thoughtful reflection, and faithful care.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em]">
            Explore
          </h2>

          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-primary-foreground/75 transition hover:text-primary-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em]">
            Connect
          </h2>

          <div className="flex gap-3">
            <Link
              href="https://www.instagram.com/ette_mugo?igsh=M3N3MXN2YW5sejcx"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-md border border-primary-foreground/20"
            >
              <Camera className="h-4 w-4" />
            </Link>

            <Link
              href="#"
              aria-label="YouTube"
              className="grid h-10 w-10 place-items-center rounded-md border border-primary-foreground/20"
            >
              <PlayCircle className="h-4 w-4" />
            </Link>

            <Link
              href="mailto:hello@dwellintruth.org"
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-md border border-primary-foreground/20"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15 py-5">
        <div className="container-shell flex flex-col justify-between gap-3 text-xs text-primary-foreground/65 sm:flex-row">
          <p>© 2026 Dwell in Truth. All rights reserved.</p>
          <p>Designed with care for gospel-centered ministry.</p>
        </div>
      </div>
    </footer>
  );
}