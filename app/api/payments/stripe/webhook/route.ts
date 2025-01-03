import { NextRequest, NextResponse } from "next/server";
import stripe from "@/app/lib/payment-utilities/stripe-client";
import { db } from "@/app/api/admin-services";

const localTestHook =
  "whsec_d5cb38ae63ac9e0793de09db66bf6983f126ba9b2a93f8f252df274908529883";
const webhookSecret = localTestHook || process.env.STRIPE_WEBHOOK_SECRET;


const STRIPE_MONTHLY_SUBSCRIPTION_PRICE_ID =
  process.env.STRIPE_MONTHLY_SUBSCRIPTION_PRICE_ID;
const STRIPE_THREE_MONTHS_SUBSCRIPTION_PRICE_ID =
  process.env.STRIPE_THREE_MONTHS_SUBSCRIPTION_PRICE_ID;
const STRIPE_BIANNUAL_SUBSCRIPTION_PRICE_ID =
  process.env.STRIPE_BIANNUAL_SUBSCRIPTION_PRICE_ID;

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

  // Respond to Stripe immediately
  const response = NextResponse.json({ received: true });

  // Process the event asynchronously
  processStripeEvent(event);

  return response;
}

async function processStripeEvent(event) {
  try {
    const { type, data } = event;
    const action = data.object;

    if (type === "invoice.payment_succeeded") {
      await grantAccess(action);
    } else if (type === "customer.subscription.deleted") {
      await handleCancelSub(action);
    } else {
      console.log(`Unhandled event type: ${type}`);
    }
  } catch (err) {
    console.error(`Error processing event: ${err.message}`);
  }
}


async function grantAccess(invoice) {
  const subscriptionId = invoice.subscription; 

  if (!subscriptionId) {
    console.error("No subscription ID found in the invoice.");
    return;
  }

  try {
    // Retrieve subscription details from Stripe
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);

    if (!subscription) {
      console.error(`No subscription found with ID: ${subscriptionId}`);
      return;
    }

    console.log(`Subscription itself: ${subscription}`);
    console.log(`Subscription items: ${subscription.items.data}`);
    console.log(`userId: `, subscription.metadata.userId)

    const priceId = subscription.items.data[0]?.price.id; 
    const nextBillingDate = new Date(subscription.current_period_end * 1000); 

    let plan;
    switch (priceId) {
      case process.env.STRIPE_MONTHLY_SUBSCRIPTION_PRICE_ID:
        plan = "Monthly";
        break;
      case process.env.STRIPE_THREE_MONTHS_SUBSCRIPTION_PRICE_ID:
        plan = "Three-Months";
        break;
      case process.env.STRIPE_BIANNUAL_SUBSCRIPTION_PRICE_ID:
        plan = "Biannual";
        break;
      default:
        console.error(`Unknown price ID: ${priceId}`);
        return;
    }

    const core = {
      plan,
      status: subscription.status, 
      nextBillingDate, 
    };

    const metadata = subscription; 

    await db.collection("users").doc(subscription.metadata.userId).update({
      subscription: {
        core, 
        metadata, 
      },
    });

    console.log(
      `Access granted to user: ${subscription.metadata.userId} for plan: ${plan}`
    );
  } catch (err) {
    console.error(
      `Failed to update Firestore for subscription ${subscriptionId}:`,
      err.message
    );
  }
}


async function handleCancelSub(subscription) {
  console.log(`data.object: `, subscription);
  const userId = subscription.metadata?.userId;

  

  if (!userId) {
    console.error("No userId in subscription metadata.");
    return;
  }

  try {
    // Prepare updated core and metadata objects
    const core = {
      plan: null,
      status: "canceled", 
      nextBillingDate: null, 
    };

    const metadata = subscription; 

    await db.collection("users").doc(userId).update({
      subscription: {
        core, 
        metadata, 
      },
    });

    console.log(`Subscription canceled for user: ${userId}`);
  } catch (err) {
    console.error(
      `Failed to update Firestore for user ${userId}:`,
      err.message
    );
  }
}
