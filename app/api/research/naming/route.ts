import { NextRequest, NextResponse } from "next/server";
import { perplexity } from "@ai-sdk/perplexity";
import { streamText, smoothStream } from "ai";
import { openai } from "@ai-sdk/openai";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

      const result = await streamText({
        /* @ts-ignore */
        model: openai("gpt-3.5-turbo"),
        system: `You are a helpful assistant that helps create descriptive names for an ongoing chat between a user and 
        and an AI assistant. You will receive an array that contains a user question and an AI response, your job is to create a descriptive but short name that captures the conversation and return this as text.
        Refrain from saying things like chat topic, just give the name. Avoid adding quotes "" to your response.
        `,
        prompt: `Create a useful name for this chat conversation: ${JSON.stringify(messages)}`,
        experimental_transform: smoothStream(),
      });

    return await result.toTextStreamResponse();
  } catch (error) {
    console.error("Error generating text:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
