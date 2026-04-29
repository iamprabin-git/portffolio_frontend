import "server-only";

import { defaultSiteContent } from "@/lib/default-content";
import type { BlogPost, Project, SiteContent, SkillItem } from "@/lib/types";

function asArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? value : fallback;
}

function normalizeProjects(projects: Project[]): Project[] {
  return projects.map((p) => ({
    ...p,
    techStack: p.techStack ?? "",
    description: p.description ?? "",
    title: p.title ?? "",
    link: p.link ?? "",
  }));
}

function normalizeSkills(skills: SkillItem[]): SkillItem[] {
  return skills.map((s) => {
    const n = Number(s.percent);
    const percent = Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0;
    return { ...s, name: s.name ?? "", percent };
  });
}

function normalizeBlogs(blogs: BlogPost[]): BlogPost[] {
  return blogs.map((b) => ({
    ...b,
    title: b.title ?? "",
    excerpt: b.excerpt ?? "",
    content: b.content ?? "",
    publishedAt: b.publishedAt ?? "",
    coverImageUrl: b.coverImageUrl ?? "",
    images: Array.isArray(b.images) ? b.images.filter((url) => typeof url === "string") : [],
  }));
}

function normalizeProfile(profile: SiteContent["profile"]): SiteContent["profile"] {
  return {
    ...profile,
    aboutImageUrl: profile.aboutImageUrl ?? "",
    aboutImages: Array.isArray(profile.aboutImages)
      ? profile.aboutImages.filter((url) => typeof url === "string")
      : [],
  };
}

/** Merge stored JSON (Postgres / file) with defaults so older payloads stay valid. */
export function mergeSiteDocument(
  raw: Partial<Omit<SiteContent, "inquiries">> | undefined,
): Omit<SiteContent, "inquiries"> {
  const projects = normalizeProjects(
    asArray(raw?.projects, defaultSiteContent.projects),
  );

  return {
    profile: normalizeProfile({ ...defaultSiteContent.profile, ...raw?.profile }),
    socialLinks: asArray(raw?.socialLinks, defaultSiteContent.socialLinks),
    projects,
    blogs: normalizeBlogs(asArray(raw?.blogs, defaultSiteContent.blogs)),
    experiences: asArray(raw?.experiences, defaultSiteContent.experiences),
    skills: normalizeSkills(asArray(raw?.skills, defaultSiteContent.skills)),
    services: asArray(raw?.services, defaultSiteContent.services),
    sponsors: asArray(raw?.sponsors, defaultSiteContent.sponsors),
    crmRecords: asArray((raw as { crmRecords?: SiteContent["crmRecords"] })?.crmRecords, asArray((raw as { salesRecords?: SiteContent["crmRecords"] })?.salesRecords, defaultSiteContent.crmRecords)),
    reviews: asArray((raw as { reviews?: SiteContent["reviews"] })?.reviews, defaultSiteContent.reviews),
  };
}
