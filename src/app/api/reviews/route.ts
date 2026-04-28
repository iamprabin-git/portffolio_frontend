import { NextResponse } from "next/server";
import { readSiteContent, writeSiteContent } from "@/server/data-store";

type ReviewBody = {
  name?: string;
  role?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ReviewBody;
  if (!body.name || !body.message) {
    return NextResponse.json(
      { success: false, message: "Name and review message are required" },
      { status: 400 },
    );
  }

  try {
    const current = await readSiteContent();
    const next = {
      ...current,
      reviews: [
        {
          id: `review-${Date.now()}`,
          name: body.name.trim(),
          role: body.role?.trim() || "",
          message: body.message.trim(),
          createdAt: new Date().toISOString(),
          approved: false,
        },
        ...current.reviews,
      ],
    };
    await writeSiteContent(next);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to submit review";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
