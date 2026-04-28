import { NextResponse } from "next/server";
import { addInquiry } from "@/server/data-store";

type InquiryBody = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as InquiryBody;

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { success: false, message: "All fields are required" },
      { status: 400 },
    );
  }

  try {
    await addInquiry({
      name: body.name,
      email: body.email,
      message: body.message,
      createdAt: new Date().toISOString(),
      approved: false,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to send inquiry";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
