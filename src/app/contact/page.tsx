import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ContactForm from "@/app/contact/ContactForm";
import { getSocialIcon } from "@/lib/social-icon";
import { isExternalHttpHref } from "@/lib/is-valid-url";
import { readPublicSiteContent } from "@/server/data-store";

export default async function ContactPage() {
  let content;
  try {
    content = await readPublicSiteContent();
  } catch {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="text-muted-foreground">We couldn&apos;t load this page right now. Please try again shortly.</p>
      </main>
    );
  }
  const socialLinks = content.socialLinks.filter((item) => isExternalHttpHref(item.url));

  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:gap-8">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-2xl">Contact</CardTitle>
          <CardDescription>Send a message — it will appear in your admin inquiries.</CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-xl">Follow & connect</CardTitle>
          <CardDescription>Social media links are available here and in the footer.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {socialLinks.length > 0 ? (
            socialLinks.map((item, index) => (
              <Link
                key={`${item.label}-${item.url}-${index}`}
                href={item.url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
              >
                {getSocialIcon(item)}
                <span className="truncate">{item.label}</span>
              </Link>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No social media links added yet.</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
