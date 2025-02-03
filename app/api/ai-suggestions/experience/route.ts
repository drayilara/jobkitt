import { NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { workExperiencInputSchema, workExperienceOutputSchema } from "@/app/lib/schemas";
import { generateAIWorkExperiencePrompt } from "@/app/lib/prompts";

export async function POST(request) {
  try {
    const { userText, jobTitle, description, research } = await request.json();

    const availableData = { userText, description, jobTitle, research }

    console.log({ userText, description, jobTitle, research })

    const { object: structuredData } = await generateObject({
      model: openai(process.env.OPENAI_API_STRUCTURED_OUTPUT_MODEL, {
        structuredOutputs: true,
      }),
      messages: [
        {
          role: "system",
          content: generateAIWorkExperiencePrompt(workExperiencInputSchema),
        },
        {
          role: "user",
          content: `Please generate a list of work experience from this data:\n\n${JSON.stringify(
            availableData
          )}`,
        },
      ],
      schema: workExperienceOutputSchema,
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
