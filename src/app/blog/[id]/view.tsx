"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost, Review } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { isValidImageSrc } from "@/lib/is-valid-image-url";

type Props = {
  blog: BlogPost;
  imageUrls: string[];
  relatedBlogs: BlogPost[];
  reviews: Review[];
};

export default function BlogDetailClient({ blog, imageUrls, relatedBlogs, reviews }: Props) {
  const gallery = useMemo(() => imageUrls.filter((url) => isValidImageSrc(url)), [imageUrls]);
  const [activeImage, setActiveImage] = useState(gallery[0] ?? "");

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to Blogs
        </Link>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{blog.title}</h1>
        <p className="text-sm text-muted-foreground">{blog.publishedAt}</p>
      </div>

      <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted">
            {activeImage ? (
              <Image
                src={activeImage}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                No preview image available
              </div>
            )}
          </div>

          {gallery.length > 0 ? (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-5">
              {gallery.map((url) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(url)}
                  className={`relative aspect-square overflow-hidden rounded-xl border transition ${
                    activeImage === url
                      ? "border-primary ring-2 ring-primary/30"
                      : "border-border hover:border-primary/60"
                  }`}
                >
                  <Image src={url} alt={blog.title} fill className="object-cover" sizes="96px" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-xl">Blog Details</CardTitle>
            <CardDescription>Clean overview in product-style layout</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge variant="outline">Published {blog.publishedAt}</Badge>
            <p className="text-sm leading-relaxed text-muted-foreground">{blog.excerpt}</p>
            <Separator />
            <div className="space-y-2">
              <h2 className="font-semibold">Full Description</h2>
              <p className="break-words whitespace-pre-wrap text-sm leading-relaxed">{blog.content}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Reviews</h2>
          <Badge variant="secondary">{reviews.length} testimonials</Badge>
        </div>
        {reviews.length === 0 ? (
          <Card>
            <CardContent className="py-6 text-sm text-muted-foreground">
              No reviews available yet.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <CardTitle className="text-base">{review.name}</CardTitle>
                  <CardDescription>{review.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{review.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Related Blogs</h2>
        {relatedBlogs.length === 0 ? (
          <Card>
            <CardContent className="py-6 text-sm text-muted-foreground">
              Related posts will appear once you add more blogs.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedBlogs.map((item) => (
              <Card key={item.id}>
                {isValidImageSrc(item.coverImageUrl) ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl">
                    <Image
                      src={item.coverImageUrl!.trim()}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 30vw"
                    />
                  </div>
                ) : null}
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-base">{item.title}</CardTitle>
                  <CardDescription>{item.publishedAt}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="line-clamp-3 text-sm text-muted-foreground">{item.excerpt}</p>
                  <Link
                    href={`/blog/${encodeURIComponent(item.id)}`}
                    className="inline-flex text-sm font-medium text-primary hover:underline"
                  >
                    Read post
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
