import { NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { resumeSchema } from "@/app/lib/schemas";
import {
  resumeEnhancerSystemPrompt,
  resumeParserStrictSystemPrompt,
} from "@/app/lib/prompts";

export const maxDuration = 60;

export async function POST(request) {
  try {
    const { resumeText, autoImproveResume } = await request.json();

    console.log({ resumeText, autoImproveResume });

    if (!resumeText) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 }
      );
    }

    const { object: structuredData } = await generateObject({
      model: openai(process.env.OPENAI_API_STRUCTURED_OUTPUT_MODEL, {
        structuredOutputs: true,
      }),
      messages: [
        {
          role: "system",
          content: autoImproveResume
            ? resumeEnhancerSystemPrompt(resumeSchema)
            : resumeParserStrictSystemPrompt(resumeSchema),
        },
        {
          role: "user",
          content: `Please extract the following information from the resume:\n\n${resumeText}`,
        },
      ],
      schema: resumeSchema,
    });

    console.log("Data: ", structuredData);

    return NextResponse.json({ data: structuredData });
  } catch (error) {
    console.error("Error parsing resume:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
