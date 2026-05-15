import axios from "axios";
import { NextResponse } from "next/server";
import { TranslationRequest, TranslationResponse } from "@/types/translate";

export async function POST(req: Request) {
  try {
    const { text, targetLang }: TranslationRequest = await req.json();

    const { data } = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `Translate the following text to ${
              targetLang === "ko" ? "Korean" : "Japanese"
            }: ${text}`,
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    const result: TranslationResponse = {
      result: data.choices[0].message.content,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("[translate route error]", error);
    return NextResponse.json(
      { result: "", error: "Translation failed" },
      { status: 500 }
    );
  }
}
