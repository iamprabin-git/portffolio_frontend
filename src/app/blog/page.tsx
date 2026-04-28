import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { readSiteContent } from "@/server/data-store";
import { isValidImageSrc } from "@/lib/is-valid-image-url";

export default async function BlogPage() {
  const content = await readSiteContent();

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="mb-6 text-2xl font-bold tracking-tight sm:mb-8 sm:text-3xl">Blog</h1>
      <div className="space-y-8">
        {content.blogs.map((blog) => (
          <Card key={blog.id}>
            {isValidImageSrc(blog.coverImageUrl) ? (
              <div className="relative aspect-[3/1] w-full overflow-hidden rounded-t-xl">
                <Image
                  src={blog.coverImageUrl!.trim()}
                  alt={blog.title || "Blog"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 896px) 100vw, 896px"
                />
              </div>
            ) : null}
            <CardHeader>
              <CardTitle className="text-2xl">{blog.title}</CardTitle>
              <CardDescription>{blog.publishedAt}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{blog.excerpt}</p>
              <Separator />
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{blog.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
