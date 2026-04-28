import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import type { SiteContent } from "@/lib/types";
import { mergeSiteDocument } from "@/server/merge-site-content";

const LOCAL_PATH = path.join(process.cwd(), "data", "site-content.json");

export async function readLocalSiteDocument(): Promise<Omit<SiteContent, "inquiries"> | null> {
  try {
    const raw = await fs.readFile(LOCAL_PATH, "utf-8");
    const parsed = JSON.parse(raw) as unknown;
    if (parsed == null || typeof parsed !== "object") return null;
    return mergeSiteDocument(parsed as Partial<Omit<SiteContent, "inquiries">>);
  } catch {
    return null;
  }
}

export async function writeLocalSiteDocument(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
  const doc = {
    profile: content.profile,
    socialLinks: content.socialLinks,
    projects: content.projects,
    blogs: content.blogs,
    experiences: content.experiences,
    skills: content.skills,
    services: content.services,
    sponsors: content.sponsors,
    crmRecords: content.crmRecords,
    reviews: content.reviews,
  };
  await fs.writeFile(LOCAL_PATH, `${JSON.stringify(doc, null, 2)}\n`, "utf-8");
}
