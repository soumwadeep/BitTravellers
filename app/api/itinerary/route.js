import OpenAI from "openai";
import { NextResponse } from "next/server";

const ai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function POST(request) {
  console.log("Request received");

  try {
    const { prompt } = await request.json();

    console.log("Calling OpenRouter...");

    const completion = await ai.chat.completions.create({
      model: process.env.AI_MODEL || "moonshotai/kimi-k2:free",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    console.log("OpenRouter replied");

    return NextResponse.json({
      text: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
