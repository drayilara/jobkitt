import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SK, {
  apiVersion: "2024-10-28.acacia",
});

const annualSubPlan = process.env.ANNUAL_PRICE_ID

export async function POST(request) {
  try {
    const { priceId, userId } = await request.json();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: priceId === annualSubPlan ? "subscription" : "payment",
      success_url: `${process.env.BASE_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/payment-cancelled`,
      metadata: { userId }, // This is how I will track the resource the user want to download and redirect back to it on the success page.
    });

    // Respond with the session URL for the frontend to redirect
    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error) {
    console.error("Error creating Stripe Checkout session:", error);

    // Handle Stripe-specific errors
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
