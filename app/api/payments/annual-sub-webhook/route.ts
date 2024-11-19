import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SK, {
  apiVersion: "2024-10-28.acacia",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  let event;
  const sig = request.headers.get("stripe-signature");
  const rawBody = await request.text();

  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    return NextResponse.json(
      { error: "Webhook signature verification failed." },
      { status: 400 }
    );
  }

  if (event.type === "invoice.payment_succeeded") {
    try {
      const invoice = event.data.object;
      const subscriptionId = invoice.subscription;
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const userId = subscription.metadata?.userId;

      await grantOneYearAccess(userId);

      return NextResponse.json({ success: true });
    } catch (err) {
      return NextResponse.json({ error: "Failed to process event." }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}

async function grantOneYearAccess(userId) {
  console.log(`Granting 1-year access to user: ${userId}`);
}
