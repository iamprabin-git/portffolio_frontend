"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";

type HeaderProps = {
  profile: Profile;
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ profile }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-3 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="inline-flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-xl font-semibold text-foreground transition-colors hover:text-primary sm:text-2xl"
          onClick={() => setMobileMenuOpen(false)}
        >
          {isValidImageSrc(profile.iconUrl) ? (
            <Image
              src={profile.iconUrl.trim()}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-lg object-cover"
            />
          ) : null}
          {!isValidImageSrc(profile.iconUrl) && isValidImageSrc(profile.logoUrl) ? (
            <Image
              src={profile.logoUrl.trim()}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-lg object-cover"
            />
          ) : null}
          <span className="line-clamp-2 max-w-[min(100%,14rem)] text-xl font-semibold leading-snug text-slate-700 dark:text-slate-200 sm:max-w-none sm:text-[28px] md:text-[32px]">
            {profile.name}
          </span>
        </Link>

        <div className="flex items-center justify-end gap-1 sm:hidden">
          <ThemeToggle />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-md"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>

        <nav className="hidden max-w-full items-center gap-1 overflow-x-auto overflow-y-hidden pb-1 [-webkit-overflow-scrolling:touch] sm:flex sm:flex-wrap sm:overflow-visible sm:pb-0">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-base sm:text-lg")}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="/admin"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-primary/20 text-base hover:border-primary/40 sm:text-lg",
            )}
          >
            Admin
          </Link>
        </nav>

        {mobileMenuOpen ? (
          <div className="rounded-lg border border-border/70 bg-card/90 p-2 sm:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={`${item.href}-mobile`}
                  href={item.href}
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "justify-start text-base")}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1">
              <Link
                href="/admin"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                    "ml-auto h-8 rounded-md border-primary/25 px-3 text-sm",
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
