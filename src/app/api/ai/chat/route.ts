import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

console.log("GEMINI_API_KEY exists:", !!process.env.GEMINI_API_KEY);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it in Settings > Secrets in the Google AI Studio UI.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

export async function POST(req: Request) {
  try {
    const { messages, systemInstruction } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request. 'messages' array is required." }, { status: 400 });
    }

    const ai = getGeminiClient();

    // Map frontend roles to Gemini contents structure: user and model
    const contents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction || "You are an elite productivity strategist and deadline guardian called 'Last-Minute Life Saver'. Help the user prioritize, find quick strategies to execute tasks, and motivate them with highly tactical advice. Keep formatting clear and scannable.",
        temperature: 0.7,
      }
    });

    return NextResponse.json({ text: response.text || "No response generated." });
  } catch (error: any) {
    console.error("Gemini Chat Route Error:", error);
    return NextResponse.json({
      error: error.message || "Failed to generate response",
      isConfigError: !process.env.GEMINI_API_KEY
    }, { status: 500 });
  }
}
