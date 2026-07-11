"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <div className="grid h-12 w-12 place-items-center rounded-full border border-primary/25 bg-card text-primary shadow-soft">
            <span className="font-serif text-xl">D</span>
          </div>

          <div className="hidden leading-tight sm:block">
            <p className="font-serif text-lg">Dwell in Truth</p>
            <p className="text-xs text-muted-foreground">
              Abide in His Word
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  isActive && "text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-4 w-4" />
          </Button>

          <Button asChild size="sm">
            <Link href="/give">Give / Support</Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {isOpen ? (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container-shell grid gap-1 py-4">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-3 text-sm font-medium text-muted-foreground",
                    isActive && "bg-secondary text-primary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <Button asChild className="mt-3">
              <Link href="/give" onClick={() => setIsOpen(false)}>
                Give / Support
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}