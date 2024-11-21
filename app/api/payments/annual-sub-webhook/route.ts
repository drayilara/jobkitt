import { NextRequest, NextResponse } from "next/server";
import stripe from "@/app/lib/payment-utilities/stripe-client";


const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  let event;

  // Get raw request body
  const rawBody = await request.text();
  const signature = request.headers.get("Stripe-Signature") as string;

  console.log("rawBody: ", rawBody);
  console.log("signature: ", signature);

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    console.log("Webhook event:", event);
  } catch (err) {
    console.error("Error verifying webhook signature:", err.message);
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

      console.log("subscription: ", subscription);

      // Example: Grant access or handle subscription logic here
      /* const userId = subscription.metadata?.userId;
      await grantOneYearAccess(userId); */

      return NextResponse.json({ success: true });
    } catch (err) {
      console.error("Error processing event:", err.message);
      return NextResponse.json(
        { error: "Failed to process event." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ received: true });
}

async function grantOneYearAccess(userId) {
  console.log(`Granting 1-year access to user: ${userId}`);
}
