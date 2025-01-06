import { NextResponse } from "next/server";
import stripe from "@/app/lib/payment-utilities/stripe-client";

export async function POST(request) {
  try {
    const { priceId, userId } = await request.json();

    console.log({priceId, userId})

    console.log({ priceId, userId })

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.BASE_URL}/resume-builder/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/resume-builder/dashboard`,
      subscription_data: {
      metadata: { userId },
      }
    });

    // Respond with the session URL for the frontend to redirect
    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error) {
    console.error("Error creating Stripe Checkout session:", error);

    if (error.raw && error.raw.message) {
      return NextResponse.json(
        { error: `Stripe API error: ${error.raw.message}` },
        { status: 400 }
      );
    }

    // General error fallback
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
