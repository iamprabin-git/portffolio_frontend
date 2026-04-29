import Image from "next/image";
import Link from "next/link";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { readPublicSiteContent } from "@/server/data-store";
import { isValidImageSrc } from "@/lib/is-valid-image-url";

export default async function BlogPage() {
  let content;
  try {
    content = await readPublicSiteContent();
  } catch {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
        <p className="text-muted-foreground">We couldn&apos;t load this page right now. Please try again shortly.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-6 text-2xl font-bold tracking-tight sm:mb-8 sm:text-3xl">Blog</h1>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {content.blogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${encodeURIComponent(blog.id)}`} className="block">
            <Card className="h-full transition hover:shadow-md">
              {isValidImageSrc(blog.coverImageUrl) ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl">
                  <Image
                    src={blog.coverImageUrl!.trim()}
                    alt={blog.title || "Blog"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                </div>
              ) : null}
              <CardHeader>
                <CardTitle className="line-clamp-2 text-xl">{blog.title}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
