import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button-variants";
import { isExternalHttpHref, isValidHref } from "@/lib/is-valid-url";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
import { cn } from "@/lib/utils";
import { readPublicSiteContent } from "@/server/data-store";

export default async function PortfolioPage() {
  let content;
  try {
    content = await readPublicSiteContent();
  } catch {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <p className="text-muted-foreground">We couldn&apos;t load this page right now. Please try again shortly.</p>
      </main>
    );
  }
  const { projects } = content;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Portfolio</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        A detailed look at recent work and consulting projects.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="overflow-hidden pt-0">
            <div className="relative aspect-[16/10]">
              {isValidImageSrc(project.imageUrl) ? (
                <Image
                  src={project.imageUrl!.trim()}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
                  Project preview
                </div>
              )}
            </div>
            <CardHeader>
              <CardTitle className="break-words">{project.title}</CardTitle>
              <CardDescription className="break-words">{project.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{project.techStack}</p>
            </CardContent>
            <CardFooter>
              {isValidHref(project.link) ? (
                <a
                  href={project.link.trim()}
                  target={isExternalHttpHref(project.link) ? "_blank" : undefined}
                  rel={isExternalHttpHref(project.link) ? "noopener noreferrer" : undefined}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  View project
                </a>
              ) : null}
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
