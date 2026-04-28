"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function toTitleCase(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") {
    return null;
  }

  const parts = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border/60 bg-background/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 text-sm sm:px-6">
        <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
          Home
        </Link>
        {parts.map((part, index) => {
          const href = `/${parts.slice(0, index + 1).join("/")}`;
          const isLast = index === parts.length - 1;

          return (
            <span key={href} className="inline-flex items-center gap-2">
              <span className="text-muted-foreground/70">/</span>
              {isLast ? (
                <span className="font-medium text-foreground">{toTitleCase(part)}</span>
              ) : (
                <Link href={href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {toTitleCase(part)}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
