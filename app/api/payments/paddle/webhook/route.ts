import { Paddle, EventName } from '@paddle/paddle-node-sdk';
import { NextRequest, NextResponse } from 'next/server';

const paddle = new Paddle(process.env.PADDLE_API_KEY);

export async function POST(request: Request) {
  try {
    // Get the raw request body as text
    const rawBody = await request.text();
    const signature = request.headers.get('paddle-signature') as string;

    if (!signature) {
      return new Response(
        JSON.stringify({ error: 'Missing Paddle-Signature header' }),
        { status: 400 }
      );
    }

    const secretKey = process.env.PADDLE_WEBHOOK_SECRET || '';

    // Verify the webhook payload
    const eventData = await paddle.webhooks.unmarshal(rawBody, secretKey, signature);

    // Acknowledge receipt of the webhook
    const acknowledgeResponse = NextResponse.json(
      { message: 'Webhook acknowledged' },
      { status: 200 }
    );

    // Handle processing in the background
    processWebhookEvent(eventData).catch((error) => {
      console.error('Error in background processing:', error);
    });

    return acknowledgeResponse;
  } catch (error) {
    console.error('Error processing Paddle webhook:', error);
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    );
  }
}

// Function to handle webhook processing
async function processWebhookEvent(eventData: any) {
  try {
    switch (eventData.eventType) {
      case 'subscription.canceled':
        console.log(`Subscription ${eventData.data.id} was cancelled`);
        // Add your cancellation logic here (e.g., update database)
        break;
      case 'subscription.created':
        console.log(`Subscription ${eventData.data.id} was created`);
        /* handle provisioning of subscription plans here. */
        // Add your creation logic here (e.g., create user in database)
        break;
      default:
        console.log(`Unhandled event: ${eventData.eventType}`);
    }
  } catch (error) {
    console.error('Error processing event:', error);
    throw error;
  }
}
