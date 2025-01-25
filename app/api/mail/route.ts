import { NextRequest, NextResponse } from "next/server";
import { sendSignupEmail } from "@/app/lib/mail";

export async function POST(request) {
  try {
    const { mail } = await request.json();

    const { to, name, type } = mail;

    switch (type) {
      case "signup":
        await sendSignupEmail(to, name);
        break;

      default:
        console.log("No mail type specified");
    }

    return NextResponse.json({ message: "sent" });
  } catch (error) {
    console.error("Error parsing resume:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
