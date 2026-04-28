import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readSiteContent, writeSiteContent } from "@/server/data-store";
import { SiteContent } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const content = await readSiteContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Omit<SiteContent, "inquiries">;
  const current = await readSiteContent();

  const updated: SiteContent = {
    ...current,
    profile: body.profile,
    socialLinks: body.socialLinks,
    projects: body.projects,
    blogs: body.blogs,
    experiences: body.experiences ?? current.experiences,
    skills: body.skills ?? current.skills,
    services: body.services ?? current.services,
    sponsors: body.sponsors ?? current.sponsors,
    crmRecords: body.crmRecords ?? current.crmRecords,
    reviews: body.reviews ?? current.reviews,
  };

  try {
    await writeSiteContent(updated);
    return NextResponse.json({ success: true, content: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to write portfolio content";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
