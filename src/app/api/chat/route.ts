import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

/**
 * AI Chat Route Handler
 * Directs incoming assistant requests to OpenAI.
 */
export async function POST(req: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      console.error("CRITICAL: OPENAI_API_KEY is missing!");
      return new Response(JSON.stringify({ error: "API Key missing" }), {
        status: 500,
      });
    }

    const { messages } = await req.json();

    const result = streamText({
      model: openai("gpt-4o-mini"),
      system: `You are an AI Authentication Assistant.
      Your goal is to help users during the signup and login processes.
      
      RULES:
      - Responses must be short, friendly, and professional.
      - Provide tips on password security, email accuracy, and overall UX.
      - When a user focuses on a field, give a brief, relevant advice.
      - Speak strictly in English.
      - Never repeat or store the user's password.`,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("AI Route Error:", error);
    return new Response(JSON.stringify({ error: "AI communication failed" }), {
      status: 500,
    });
  }
}
