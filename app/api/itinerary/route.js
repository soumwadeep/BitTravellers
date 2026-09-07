import OpenAI from "openai";
import { NextResponse } from "next/server";

const ai = new OpenAI({
  apiKey: process.env.OMNIROUTE_API_KEY,
  baseURL: process.env.OMNIROUTE_API_URL || "https://omni.soumwadeepguha.com/v1",
  // Omniroute's Cloudflare rule rejects the OpenAI SDK's default user agent.
  defaultHeaders: {
    "User-Agent": "BitTravellers/1.0",
  },
});

export async function POST(request) {
  console.log("Request received");

  try {
    const { prompt } = await request.json();

    if (!process.env.OMNIROUTE_API_KEY) {
      throw new Error("The Omniroute API key has not been configured.");
    }

    console.log("Calling Omniroute...");

    const completion = await ai.chat.completions.create({
      model: process.env.AI_MODEL || "auto/best-chat",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    console.log("Omniroute replied");

    return NextResponse.json({
      text: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);

    const isGatewayBlocked = err.status === 403;
    return NextResponse.json(
      {
        error: isGatewayBlocked
          ? "Omniroute rejected the request. Please try again shortly."
          : err.message,
      },
      { status: isGatewayBlocked ? 502 : 500 }
    );
  }
}
