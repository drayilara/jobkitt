import { NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { professionalSummaryOutputSchema, professionalSummaryInputSchema } from "@/app/lib/schemas";
import { generateAIProfessionalSummaryPrompt } from "@/app/lib/prompts";

export async function POST(request) {
  try {
    // Parse and validate input
    const { userText, skills, experience, description, research } = await request.json();

    const availableData = { userText, skills, experience, description, research }

    console.log({ userText, skills, experience, description })

    // Prepare AI generation with proper prompt and precautions
    const { object: structuredData } = await generateObject({
      model: openai(process.env.OPENAI_API_STRUCTURED_OUTPUT_MODEL, {
        structuredOutputs: true,
      }),
      messages: [
        {
          role: "system",
          content: generateAIProfessionalSummaryPrompt(
            professionalSummaryInputSchema
          ),
        },
        {
          role: "user",
          content: `Please generate a list of possible professional summaries from this data:\n\n${JSON.stringify(
            availableData
          )}`,
        },
      ],
      schema: professionalSummaryOutputSchema,
    });


    return NextResponse.json(structuredData);
  } catch (error) {
    console.error("Error processing request:", error);

    // Handle specific OpenAI errors
    if (error.response) {
      return NextResponse.json(
        { error: `OpenAI API error: ${error.response.data.error.message}` },
        { status: error.response.status }
      );
    }

    // General error fallback
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
