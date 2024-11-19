import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SK, {
  apiVersion: "2024-10-28.acacia",
});

export async function POST(request) {
  try {
    const { sessionId } = await request.json();

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Invalid session ID" },
        { status: 400 }
      );
    }

    const isSubscription = session.mode === "subscription";
    const isOneTimePayment = session.mode === "payment";

    if (isOneTimePayment) {
      if (session.payment_status === "paid") {
        return NextResponse.json({
          success: true,
          message: "One-time payment verified successfully",
          metadata: session.metadata || {},
        });
      } else {
        return NextResponse.json(
          {
            success: false,
            message: "One-time payment not completed or failed",
            metadata: session.metadata || {},
          },
          { status: 400 }
        );
      }
    } else if (isSubscription) {
      return NextResponse.json({
        success: true,
        message: "Subscription session is valid",
        metadata: session.metadata || {},
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Unknown session type",
          metadata: session.metadata || {},
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Error verifying session:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
