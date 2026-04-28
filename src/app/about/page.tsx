import { readSiteContent } from "@/server/data-store";

export default async function AboutPage() {
  const content = await readSiteContent();
  const { profile, experiences, skills } = content;
  const aboutCopy = profile.aboutText?.trim() || profile.bio;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">About</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{aboutCopy}</p>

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
