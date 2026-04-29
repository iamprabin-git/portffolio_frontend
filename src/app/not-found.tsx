import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">404</p>
      <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Page not found</h1>
      <p className="mt-3 text-muted-foreground">
        That URL doesn&apos;t exist or may have moved. Try the homepage or contact instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ size: "sm" }), "rounded-full px-6")}>
          Home
        </Link>
        <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-full px-6")}>
          Contact
        </Link>
      </div>
    </main>
  );
}
