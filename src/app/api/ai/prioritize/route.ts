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
    const { tasks } = await req.json();

    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return NextResponse.json({ error: "Please provide an array of tasks to prioritize." }, { status: 400 });
    }

    const ai = getGeminiClient();

    const taskListString = tasks.map((t, idx) =>
      `${idx + 1}. Title: ${t.title} | Workspace Space: ${t.space || 'General'} | Deadline: ${t.deadline || 'None'} | User-set Priority: ${t.priority || 'Medium'} | Status: ${t.status || 'Pending'} | Desc: ${t.description || 'None'}`
    ).join("\n");

    const prompt = `Analyze these tasks and return an optimal prioritization list for a user under pressure. Reorder them starting from the absolute most critical, immediate priorities. Provide an Urgency Level (0-100), AI Priority score, specific Tactical Strategy, and estimated completion action for each.

Tasks list to prioritize:
${taskListString}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an AI task triaging engine. Reorder tasks to prevent deadline failures, maximize focus, and reduce cognitive load. Return your response strictly in the requested JSON schema format.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reasoning: {
              type: Type.STRING,
              description: "A short high-level overview of the time-crunch strategy you developed for this specific task set."
            },
            prioritizedTasks: {
              type: Type.ARRAY,
              description: "The list of tasks reorganized by absolute priority and urgency.",
              items: {
                type: Type.OBJECT,
                properties: {
                  originalIndex: {
                    type: Type.INTEGER,
                    description: "The 1-based index of this task in the original incoming list."
                  },
                  title: { type: Type.STRING },
                  urgencyScore: {
                    type: Type.INTEGER,
                    description: "Urgency score from 0 to 100 based on deadline closeness and impact."
                  },
                  aiPriority: {
                    type: Type.STRING,
                    description: "The calculated priority: 'CRITICAL', 'HIGH', 'MEDIUM', or 'LOW'."
                  },
                  tacticalStrategy: {
                    type: Type.STRING,
                    description: "Specific actionable advice on how to micro-execute or delegate this task immediately."
                  },
                  quickWinTimer: {
                    type: Type.INTEGER,
                    description: "A recommended Pomodoro timer duration in minutes to build momentum (e.g. 15, 25, 50)."
                  }
                },
                required: ["originalIndex", "title", "urgencyScore", "aiPriority", "tacticalStrategy", "quickWinTimer"]
              }
            }
          },
          required: ["reasoning", "prioritizedTasks"]
        }
      }
    });

    const resultText = response.text || "{}";
    return NextResponse.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Gemini Prioritize Route Error:", error);
    return NextResponse.json({
      error: error.message || "Failed to analyze priorities",
      isConfigError: !process.env.GEMINI_API_KEY
    }, { status: 500 });
  }
}
