import { NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { resumeSchema } from "@/app/lib/resume-schema";
import {
  resumeParserSystemPrompt,
  resumeParserStrictSystemPrompt,
} from "@/app/lib/prompts";

/* 
Improvement opportunities:

- Test different models
- Test different prompts

*/

export async function POST(request) {
  try {
      const { resumeText, autoImproveResume } = await request.json();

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
            ? resumeParserSystemPrompt(resumeSchema)
            : resumeParserStrictSystemPrompt(resumeSchema),
        },
        {
          role: "user",
          content: `Please extract the following information from the resume:\n\n${resumeText}`,
        },
      ],
      schema: resumeSchema,
    });

    return NextResponse.json({ data: structuredData });
  } catch (error) {
    console.error("Error parsing resume:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
