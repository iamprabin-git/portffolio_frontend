import Image from "next/image";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
import { readPublicSiteContent } from "@/server/data-store";

export default async function AboutPage() {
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
  const { profile, experiences, skills } = content;
  const aboutCopy = profile.aboutText?.trim() || profile.bio;
  const aboutImages = [profile.aboutImageUrl, ...(profile.aboutImages ?? [])].filter((src) =>
    isValidImageSrc(src),
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <section
        className={
          aboutImages.length > 0
            ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(220px,320px)] lg:items-stretch lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(240px,360px)]"
            : ""
        }
      >
        <div className="min-w-0">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">About</h1>
          <p className="mt-4 break-words leading-relaxed text-muted-foreground">{aboutCopy}</p>
        </div>
        {aboutImages.length > 0 ? (
          <div className="grid min-w-0 grid-cols-2 gap-3 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:sticky lg:top-24">
            {aboutImages.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative aspect-[2/3] overflow-hidden rounded-xl border lg:aspect-auto lg:min-h-[140px] lg:flex-1 lg:basis-0"
              >
                <Image
                  src={src.trim()}
                  alt={`${profile.name} about image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 45vw, (max-width: 1280px) 320px, 360px"
                />
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Experience</h2>
        <div className="mt-4 space-y-4">
          {experiences.map((exp) => (
            <article key={exp.id} className="rounded-lg border p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{exp.year}</p>
              <h3 className="mt-1 text-lg font-semibold">{exp.title}</h3>
              <p className="text-sm text-muted-foreground">{exp.company}</p>
              <p className="mt-2 text-sm leading-relaxed">{exp.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Skills</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.id} className="rounded-lg border p-4">
              <div className="mb-2 flex items-center justify-between text-sm font-medium">
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${skill.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
