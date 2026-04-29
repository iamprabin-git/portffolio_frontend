import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import ReviewForm from "@/components/reviews/ReviewForm";
import { readPublicSiteContent } from "@/server/data-store";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
import { isExternalHttpHref, isValidHref } from "@/lib/is-valid-url";
import { cn } from "@/lib/utils";

export default async function Homepage() {
  // Error handling for the data fetch to prevent 500 errors
  let content;
  try {
    content = await readPublicSiteContent();
  } catch (error) {
    console.error("Failed to load site content:", error);
    return <div className="flex h-screen items-center justify-center">Maintenance in progress. Please check back soon.</div>;
  }

  const { profile, projects, blogs, experiences, skills, services, sponsors, reviews } = content;
  const heroSrc = isValidImageSrc(profile.heroImageUrl) ? profile.heroImageUrl.trim() : null;
  const aboutImageSrc = isValidImageSrc(profile.aboutImageUrl)
    ? profile.aboutImageUrl.trim()
    : (profile.aboutImages ?? []).find((src) => isValidImageSrc(src))?.trim() ?? null;
  const aboutFull = profile.aboutText?.trim() || profile.bio;
  const aboutHalfLen = Math.max(0, Math.ceil(aboutFull.length / 2));
  const aboutPreview =
    aboutFull.length <= aboutHalfLen ? aboutFull : `${aboutFull.slice(0, aboutHalfLen).trimEnd()}…`;
  const approvedReviews = reviews.filter((review) => review.approved).slice(0, 6);

  return (
    <main className="bg-background text-foreground transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-violet-100/90 via-sky-50 to-amber-50/70 dark:from-muted/60 dark:via-background dark:to-muted/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,oklch(0.72_0.17_280_/_0.35),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] dark:from-primary/10 dark:via-transparent dark:to-transparent" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:grid-cols-2 md:py-24">
          <div className="z-10 min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-primary sm:text-sm">Software Developer</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-7xl">
              {profile.name}
            </h1>
            <div className="spark-paragraph mt-4 max-w-xl sm:mt-6">
              <div className="spark-paragraph-stars" aria-hidden />
              <div className="spark-paragraph-current" aria-hidden />
              <p className="relative z-[1] text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.bio}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-full px-6 shadow-md transition-transform hover:-translate-y-0.5 sm:px-8",
                )}
              >
                Let&apos;s work together
              </Link>
              {isExternalHttpHref(profile.cvUrl) ? (
                <a
                  href={profile.cvUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 rounded-full px-6 sm:px-8",
                  )}
                >
                  View resume
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative flex w-full justify-center">
            <div className="absolute -inset-4 rounded-full bg-violet-400/20 blur-3xl dark:bg-blue-500/10 dark:blur-3xl" />
            {heroSrc ? (
              <Image
                src={heroSrc}
                alt={profile.name}
                width={600}
                height={600}
                className="relative z-10 aspect-square max-h-[min(70vw,28rem)] w-full max-w-md rounded-[1.5rem] object-cover shadow-2xl shadow-violet-500/20 ring-1 ring-violet-500/15 dark:shadow-black/30 dark:ring-border sm:rounded-[2rem]"
                priority
                sizes="(max-width: 768px) 100vw, 28rem"
              />
            ) : (
              <div className="relative z-10 flex aspect-square w-full max-w-md items-center justify-center rounded-[1.5rem] border-2 border-dashed border-primary/25 bg-muted/50 px-4 text-center text-sm text-muted-foreground sm:rounded-[2rem] sm:text-base">
                Add a hero image in admin
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="min-w-0">
            <h2 className="text-2xl font-black uppercase tracking-tighter text-foreground sm:text-3xl md:text-5xl">About</h2>
            {aboutImageSrc ? (
              <div className="relative mx-auto mb-4 mt-4 aspect-[4/3] w-full max-w-[200px] overflow-hidden rounded-xl border sm:max-w-[240px] lg:hidden">
                <Image
                  src={aboutImageSrc}
                  alt={`${profile.name} about`}
                  fill
                  className="object-cover"
                  sizes="240px"
                />
              </div>
            ) : null}
            <div className="spark-paragraph mt-4 sm:mt-6">
              <div className="spark-paragraph-stars" aria-hidden />
              <div className="spark-paragraph-current" aria-hidden />
              <p className="relative z-[1] text-sm leading-relaxed text-muted-foreground sm:text-base">{aboutPreview}</p>
            </div>
            <Link
              href="/about"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-6")}
            >
              Read more
            </Link>
          </div>

          <div className="min-w-0">
            {aboutImageSrc ? (
              <div className="relative mx-auto mb-5 hidden aspect-[4/3] w-full max-w-[200px] overflow-hidden rounded-xl border sm:max-w-[240px] lg:mx-0 lg:mb-6 lg:block">
                <Image
                  src={aboutImageSrc}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="240px"
                />
              </div>
            ) : null}
            <h3 className="text-lg font-bold text-primary sm:text-xl">Professional journey</h3>
            <div className="mt-6 space-y-10 border-l-2 border-primary/20 pl-6 sm:mt-8 sm:space-y-12 sm:border-border sm:pl-8 dark:border-border">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-background bg-primary sm:-left-[41px] sm:h-5 sm:w-5" />
                  <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">{exp.year}</span>
                  <h4 className="mt-1 break-words text-xl font-bold">{exp.title}</h4>
                  <p className="font-medium text-primary/90">{exp.company}</p>
                  <div className="spark-paragraph mt-3">
                    <div className="spark-paragraph-stars" aria-hidden />
                    <div className="spark-paragraph-current" aria-hidden />
                    <p className="relative z-[1] break-words text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-sky-50/60 to-muted/40 py-16 dark:from-transparent dark:to-muted/50 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-black text-foreground sm:text-3xl md:text-4xl">Technical expertise</h2>
          <div className="mt-10 grid gap-x-8 gap-y-6 sm:mt-16 sm:gap-x-12 sm:gap-y-8 md:grid-cols-2">
            {skills.map((skill) => {
              const percentage = Math.min(100, Math.max(0, skill.percent));
              return (
                <div key={skill.id} className="group">
                  <div className="mb-3 flex justify-between font-bold">
                    <span className="text-sm uppercase tracking-wider text-foreground">{skill.name}</span>
                    <span className="text-primary">{percentage}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary shadow-sm transition-all duration-1000 ease-out"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/about" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              Read more
            </Link>
          </div>
        </div>
      </section>

      {services.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 className="text-center text-2xl font-black text-foreground sm:text-3xl md:text-4xl">Services</h2>
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {services.map((s) => (
              <Card key={s.id}>
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">{s.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/about" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              Read more
            </Link>
          </div>
        </section>
      ) : null}

      {/* Projects Grid */}
      <section id="portfolio" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="text-2xl font-black text-foreground sm:text-3xl md:text-4xl">Featured projects</h2>
        <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="group overflow-hidden pt-0 transition-shadow hover:shadow-lg hover:shadow-violet-500/10 dark:hover:shadow-black/20">
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl">
                {isValidImageSrc(project.imageUrl) ? (
                  <Image
                    src={project.imageUrl.trim()}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground text-sm">
                    Project preview
                  </div>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription className="line-clamp-2">{project.description}</CardDescription>
              </CardHeader>
              <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
                <span className="text-xs font-bold uppercase text-primary/80">{project.techStack || "Next.js"}</span>
                {isValidHref(project.link) ? (
                  <a
                    href={project.link.trim()}
                    target={isExternalHttpHref(project.link) ? "_blank" : undefined}
                    rel={isExternalHttpHref(project.link) ? "noopener noreferrer" : undefined}
                    className={cn(buttonVariants({ variant: "link" }), "h-auto p-0 text-sm")}
                  >
                    Case study →
                  </a>
                ) : null}
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/portfolio" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            Read more
          </Link>
        </div>
      </section>

      {blogs.length > 0 ? (
        <section id="blog" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 className="text-2xl font-black text-foreground sm:text-3xl md:text-4xl">Latest blogs</h2>
          <div className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {blogs.slice(0, 3).map((blog) => (
              <Card key={blog.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{blog.title}</CardTitle>
                  <CardDescription>{blog.publishedAt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-3 text-sm text-muted-foreground">{blog.excerpt}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/blog" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              Read more
            </Link>
          </div>
        </section>
      ) : null}

      {sponsors.length > 0 ? (
        <section className="border-y border-border bg-gradient-to-r from-violet-50/80 via-background to-amber-50/60 py-12 dark:from-transparent dark:via-transparent dark:to-transparent dark:bg-muted/30 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Partners &amp; sponsors
            </h2>
            <div className="sponsors-marquee mt-8 sm:mt-10">
              <div className="sponsors-marquee-track">
                {[...sponsors, ...sponsors].map((sp, index) => {
                  const inner =
                    isValidImageSrc(sp.logoUrl) ? (
                      <Image
                        src={sp.logoUrl!.trim()}
                        alt={sp.name}
                        width={320}
                        height={112}
                        className="h-20 w-auto max-w-[320px] object-contain"
                      />
                    ) : (
                      <span className="text-sm font-semibold text-foreground">{sp.name}</span>
                    );
                  return (
                    <div key={`${sp.id}-${index}`} className="shrink-0">
                      {isExternalHttpHref(sp.url) ? (
                        <a
                          href={sp.url.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block opacity-85 transition-opacity hover:opacity-100"
                          aria-hidden={index >= sponsors.length}
                          tabIndex={index >= sponsors.length ? -1 : undefined}
                        >
                          {inner}
                        </a>
                      ) : (
                        <div aria-hidden={index >= sponsors.length}>{inner}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-y border-border bg-muted/40 py-14 dark:bg-muted/40 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <h2 className="text-center text-2xl font-black text-foreground sm:text-3xl md:text-4xl">Client reviews</h2>
            <Link
              href="/#add-review"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "border-primary/30 hover:border-primary/60")}
            >
              Add review
            </Link>
          </div>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground">
            Approved testimonials from people who reached out via the contact form.
          </p>
          {approvedReviews.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
              {approvedReviews.map((r) => (
                <Card key={r.id}>
                  <CardContent className="pt-6">
                    <blockquote>
                      <p className="text-sm leading-relaxed text-foreground">&ldquo;{r.message}&rdquo;</p>
                      <footer className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">
                        — {r.name}{r.role ? `, ${r.role}` : ""}
                      </footer>
                    </blockquote>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-center text-sm text-muted-foreground">
              No approved reviews yet. Approve inquiries from admin to display them here.
            </p>
          )}

          <div id="add-review" className="mx-auto mt-8 max-w-xl rounded-xl border bg-card p-4 sm:mt-12 sm:p-6">
            <h3 className="text-base font-semibold sm:text-lg">Share your review</h3>
            <p className="mb-3 mt-1 text-xs text-muted-foreground sm:text-sm">
              Your review will be published after admin approval.
            </p>
            <ReviewForm />
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              Read more
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}