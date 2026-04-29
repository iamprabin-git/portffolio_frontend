import { notFound } from "next/navigation";
import { readPublicSiteContent } from "@/server/data-store";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
import BlogDetailClient from "@/app/blog/[id]/view";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function BlogDetailsPage({ params }: PageProps) {
  const { id } = await params;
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
  const blog = content.blogs.find((item) => item.id === id);

  if (!blog) {
    notFound();
  }

  const imageUrls = Array.from(
    new Set([blog.coverImageUrl, ...(blog.images ?? [])].filter((url) => isValidImageSrc(url))),
  );

  const relatedBlogs = content.blogs.filter((item) => item.id !== blog.id).slice(0, 3);
  const approvedReviews = content.reviews.filter((review) => review.approved).slice(0, 6);

  return (
    <BlogDetailClient
      blog={blog}
      imageUrls={imageUrls}
      relatedBlogs={relatedBlogs}
      reviews={approvedReviews}
    />
  );
}
