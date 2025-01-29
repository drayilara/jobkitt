import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

      const result = await generateText({
        /* @ts-ignore */
        model: openai("gpt-3.5-turbo"),
        system: `You are a helpful assistant that helps create summaries for an ongoing chat between a user and 
        and an AI assistant. You will receive an array that contains a user question and an AI response, your job is to create a good summary that captures the conversation and return this as text.
        keep in mind that the summary will be used as conxtex for generating cover letters or resumes using AI so ensure all context that can help is preserved.

        Rules:

        1. Ensure you only return text and no other data formats.
        2. Provide an extensively detailed summary of the conversation, do not make it short summary.
        3. Avoid say things like, "the user asked" or "ai replied", capture the essence of the conversation such that it can be built on as context by a resume or cover letter geenration model.
        `,
        prompt: `Create a useful summary for this chat conversation: ${JSON.stringify(messages)}`,
      });

    return NextResponse.json({ research: result.text });
  } catch (error) {
    console.error("Error generating text:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
