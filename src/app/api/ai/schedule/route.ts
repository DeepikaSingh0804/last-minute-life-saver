import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.");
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
    const { tasks, dayContext } = await req.json();

    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return NextResponse.json({ error: "Please provide an array of tasks to build a schedule." }, { status: 400 });
    }

    const ai = getGeminiClient();

    const taskListString = tasks.map((t, idx) =>
      `- ${t.title} [Space: ${t.space || 'General'}] (Deadline: ${t.deadline || 'N/A'}, Duration: ${t.estimatedMinutes || '30'}m)`
    ).join("\n");

    const prompt = `Create a realistic hourly emergency schedule for today. Break down the user's workload into structured blocks. Interleave focus sprints with short recharge breaks. Be extremely tactical.

Day Context: ${dayContext || "Normal workday/study day with tight deadlines"}
Tasks:
${taskListString}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite scheduler. Create a schedule from task inputs. Designate precise times, block descriptions, focus guidance, and break periods. Return strictly in the requested JSON structure.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            motivationQuote: {
              type: Type.STRING,
              description: "A strong, urgent, but empowering motivational quote for the day."
            },
            scheduleBlocks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeSlot: { type: Type.STRING, description: "e.g. '09:00 AM - 10:15 AM'" },
                  activity: { type: Type.STRING, description: "Task title, Focus Block, or Recharge Break" },
                  type: { type: Type.STRING, description: "Choose from: 'FOCUS', 'RECHARGE', 'ROUTINE', 'DELEGATE'" },
                  proTip: { type: Type.STRING, description: "A quick, laser-focused execution tip for this block." }
                },
                required: ["timeSlot", "activity", "type", "proTip"]
              }
            }
          },
          required: ["motivationQuote", "scheduleBlocks"]
        }
      }
    });

    const resultText = response.text || "{}";
    return NextResponse.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Gemini Schedule Route Error:", error);
    return NextResponse.json({
      error: error.message || "Failed to formulate schedule",
      isConfigError: !process.env.GEMINI_API_KEY
    }, { status: 500 });
  }
}
