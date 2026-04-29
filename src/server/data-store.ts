import "server-only";

import type { SiteContent } from "@/lib/types";
import { defaultSiteContent } from "@/lib/default-content";
import { readLocalSiteDocument, writeLocalSiteDocument } from "@/server/local-site-content";
import { mergeSiteDocument } from "@/server/merge-site-content";
import { formatSupabaseError } from "@/server/supabase-errors";
import { tryGetSupabaseAdmin } from "@/server/supabase-admin";

type SitePayload = Omit<SiteContent, "inquiries">;
let hasLoggedBackendReadFailure = false;
type ReadSiteContentOptions = {
  skipBackend?: boolean;
};

function getBackendApiBase(): string | null {
  const value = process.env.BACKEND_API_URL?.trim() || process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!value) {
    return null;
  }
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

async function fetchBackendJson<T>(path: string, init?: RequestInit): Promise<T> {
  const base = getBackendApiBase();
  if (!base) {
    throw new Error("Backend API URL is not configured.");
  }

  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Backend API failed (${response.status}): ${body}`);
  }

  return (await response.json()) as T;
}

function parseCreatedAt(value: Date | string | null | undefined): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "string" && value.length > 0) {
    return value;
  }
  return new Date(0).toISOString();
}

function rowToInquiry(row: {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: Date | string;
  approved?: boolean | null;
}): SiteContent["inquiries"][number] {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    createdAt: parseCreatedAt(row.created_at),
    approved: Boolean(row.approved),
  };
}

async function readSiteContentInternal(options: ReadSiteContentOptions = {}): Promise<SiteContent> {
  const { skipBackend = false } = options;
  const backendBase = getBackendApiBase();
  if (!skipBackend && backendBase) {
    try {
      const [siteData, inquiries] = await Promise.all([
        fetchBackendJson<Partial<SitePayload>>("/api/content"),
        fetchBackendJson<SiteContent["inquiries"]>("/api/inquiries"),
      ]);
      return {
        ...mergeSiteDocument(siteData),
        inquiries: Array.isArray(inquiries) ? inquiries : [],
      };
    } catch (error) {
      if (!hasLoggedBackendReadFailure) {
        hasLoggedBackendReadFailure = true;
        console.warn(
          `[readSiteContent] backend unavailable (${backendBase}), falling back to Supabase/local.`,
          error,
        );
      }
    }
  }

  hasLoggedBackendReadFailure = false;

  const sb = tryGetSupabaseAdmin();
  if (sb) {
    try {
      const { data: row, error: siteErr } = await sb
        .from("site_content")
        .select("payload")
        .eq("id", "default")
        .maybeSingle();
      if (siteErr) {
        console.warn("[readSiteContent] site_content:", formatSupabaseError(siteErr));
        return defaultSiteContent;
      }

      const siteData = row?.payload
        ? mergeSiteDocument(row.payload as Partial<SitePayload>)
        : mergeSiteDocument(undefined);

      const { data: inqRows, error: inqErr } = await sb
        .from("inquiries")
        .select("id, name, email, message, created_at")
        .order("created_at", { ascending: false });
      if (inqErr) {
        console.warn("[readSiteContent] inquiries:", formatSupabaseError(inqErr));
        return { ...siteData, inquiries: [] };
      }

      const inq = (inqRows ?? []).map((r) =>
        rowToInquiry({
          id: String(r.id),
          name: r.name,
          email: r.email,
          message: r.message,
          created_at: r.created_at as string,
          approved: (r as { approved?: boolean }).approved,
        }),
      );

      return { ...siteData, inquiries: inq };
    } catch (e) {
      console.error("[readSiteContent] supabase:", formatSupabaseError(e));
      return defaultSiteContent;
    }
  }

  const local = await readLocalSiteDocument();
  return local ? { ...local, inquiries: [] } : defaultSiteContent;
}

export async function readSiteContent(): Promise<SiteContent> {
  return readSiteContentInternal();
}

export async function readPublicSiteContent(): Promise<SiteContent> {
  const backendBase = getBackendApiBase();
  if (backendBase) {
    try {
      const [publicPayload, contactDetails, socialLinks] = await Promise.all([
        fetchBackendJson<Partial<SitePayload>>("/api/home"),
        fetchBackendJson<Pick<SiteContent["profile"], "email" | "phone" | "location">>("/api/contact-details"),
        fetchBackendJson<SiteContent["socialLinks"]>("/api/social-links"),
      ]);

      const mergedPayload = {
        ...publicPayload,
        profile: {
          ...(publicPayload.profile ?? {}),
          email: contactDetails?.email ?? "",
          phone: contactDetails?.phone ?? "",
          location: contactDetails?.location ?? "",
        },
        socialLinks: Array.isArray(socialLinks) ? socialLinks : [],
      } as Partial<SitePayload>;
      return {
        ...mergeSiteDocument(mergedPayload),
        inquiries: [],
      };
    } catch (error) {
      console.warn(`[readPublicSiteContent] backend unavailable (${backendBase}), using fallback.`, error);
    }
  }

  return readSiteContentInternal({ skipBackend: true });
}

export async function writeSiteContent(content: SiteContent): Promise<void> {
  const payload: SitePayload = {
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

  const backendBase = getBackendApiBase();
  if (backendBase) {
    await fetchBackendJson<{ ok: boolean }>("/api/content", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    return;
  }

  const sb = tryGetSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from("site_content").upsert(
      { id: "default", payload },
      { onConflict: "id" },
    );
    if (error) {
      console.error("[writeSiteContent] supabase:", formatSupabaseError(error));
      throw error;
    }
    return;
  }

  await writeLocalSiteDocument(content);
}

export async function addInquiry(inquiry: Omit<SiteContent["inquiries"][number], "id">) {
  const backendBase = getBackendApiBase();
  if (backendBase) {
    await fetchBackendJson<SiteContent["inquiries"][number]>("/api/inquiries", {
      method: "POST",
      body: JSON.stringify({
        name: inquiry.name,
        email: inquiry.email,
        message: inquiry.message,
      }),
    });
    return;
  }

  const sb = tryGetSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from("inquiries").insert({
      name: inquiry.name,
      email: inquiry.email,
      message: inquiry.message,
    });
    if (error) {
      console.error("[addInquiry] supabase:", formatSupabaseError(error));
      throw error;
    }
    return;
  }

  throw new Error(
    "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local to store inquiries.",
  );
}

export async function getInquiries(): Promise<SiteContent["inquiries"]> {
  const backendBase = getBackendApiBase();
  if (backendBase) {
    try {
      const inquiries = await fetchBackendJson<SiteContent["inquiries"]>("/api/inquiries");
      return Array.isArray(inquiries) ? inquiries : [];
    } catch (error) {
      console.error("[getInquiries] backend:", error);
      return [];
    }
  }

  const sb = tryGetSupabaseAdmin();
  if (sb) {
    try {
      const { data: rows, error } = await sb
        .from("inquiries")
        .select("id, name, email, message, created_at")
        .order("created_at", { ascending: false });
      if (error) {
        console.error("[getInquiries] supabase:", formatSupabaseError(error));
        throw error;
      }
      return (rows ?? []).map((r) =>
        rowToInquiry({
          id: String(r.id),
          name: r.name,
          email: r.email,
          message: r.message,
          created_at: r.created_at as string,
          approved: false,
        }),
      );
    } catch (e) {
      console.error("[getInquiries] supabase:", formatSupabaseError(e));
      return [];
    }
  }

  return [];
}

export async function updateInquiry(
  id: string,
  payload: Partial<Omit<SiteContent["inquiries"][number], "id">>,
) {
  const backendBase = getBackendApiBase();
  if (backendBase) {
    await fetchBackendJson<SiteContent["inquiries"][number]>(`/api/inquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    return;
  }

  const sb = tryGetSupabaseAdmin();
  if (sb) {
    const patch: Record<string, string | boolean> = {};
    if (payload.name !== undefined) {
      patch.name = payload.name;
    }
    if (payload.email !== undefined) {
      patch.email = payload.email;
    }
    if (payload.message !== undefined) {
      patch.message = payload.message;
    }
    if (payload.approved !== undefined) {
      patch.approved = payload.approved;
    }
    if (Object.keys(patch).length === 0) {
      return;
    }
    const { error } = await sb.from("inquiries").update(patch).eq("id", id);
    if (error) {
      console.error("[updateInquiry] supabase:", formatSupabaseError(error));
      throw error;
    }
    return;
  }

  throw new Error("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
}

export async function deleteInquiry(id: string) {
  const backendBase = getBackendApiBase();
  if (backendBase) {
    await fetchBackendJson<{ ok: boolean }>(`/api/inquiries/${id}`, {
      method: "DELETE",
    });
    return;
  }

  const sb = tryGetSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from("inquiries").delete().eq("id", id);
    if (error) {
      console.error("[deleteInquiry] supabase:", formatSupabaseError(error));
      throw error;
    }
    return;
  }

  throw new Error("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
}
