import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // In a production app, persist to database or dispatch to Resend / ConvertKit
    // For this portfolio: log mock receipt and return 200 OK
    return NextResponse.json(
      {
        success: true,
        message: "You are subscribed. The dispatches arrive without fluff.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process subscription request." },
      { status: 500 }
    );
  }
}
