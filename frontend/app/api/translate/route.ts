import axios from "axios";
import { NextResponse } from "next/server";

const normalizeSpringUrl = () => {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api";
  const baseUrl = rawUrl.replace(/\/+$/, "");

  return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
};

const SPRING_URL = normalizeSpringUrl();

export async function POST(req: Request) {
  try {
    const {
      texts,
      targetLang,
    }: { texts: string[]; targetLang: "KR" | "JP" } = await req.json();

    // 🔥 1. 중복 제거용 Map
    const cacheMap = new Map<string, string>();

    // 🔥 2. unique 배열
    const uniqueTexts = [...new Set(texts)];

    // 🔥 3. unique 기준으로 처리
    await Promise.all(
      uniqueTexts.map(async (text) => {
        if (!text?.trim()) return;

        // 1️⃣ 캐시 조회
        try {
          const cacheRes = await axios.get(
            `${SPRING_URL}/translate/cache`,
            {
              params: { original: text, targetLang },
              validateStatus: (status) =>
                (status >= 200 && status < 300) || status === 204,
            }
          );

          if (cacheRes.status === 200 && cacheRes.data?.translated) {
            console.log("🔥 캐시 히트:", text);
            cacheMap.set(text, cacheRes.data.translated);
            return;
          }
        } catch {
          console.log("캐시 조회 실패 → OpenAI 진행");
        }

        // 2️⃣ OpenAI 호출
        try {
          const openaiRes = await axios.post(
            "https://api.openai.com/v1/chat/completions",
            {
              model: "gpt-4o-mini",
              messages: [
                {
                  role: "system",
                  content: `Translate to ${
                    targetLang === "JP" ? "Japanese" : "Korean"
                  }. Return only translated text.`,
                },
                {
                  role: "user",
                  content: text,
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

          const translated =
            openaiRes.data.choices[0].message.content.trim();

          cacheMap.set(text, translated);

          // 3️⃣ 캐시 저장
          try {
            await axios.post(`${SPRING_URL}/translate/cache`, {
              original: text,
              translated,
              targetLang,
            });
          } catch {
            console.log("캐시 저장 실패 (무시)");
          }
        } catch (err) {
          const errorDetail = axios.isAxiosError(err)
            ? err.response?.data ?? err.message
            : err instanceof Error
              ? err.message
              : err;

          console.error("OpenAI 오류:", errorDetail);
          cacheMap.set(text, text); // ✅ 실패 시 원본 텍스트 유지
        }
      })
    );

    // 🔥 4. 원래 순서 유지해서 결과 반환
    const results = texts.map((text) => cacheMap.get(text) ?? text);

    return NextResponse.json({ translatedTexts: results });
  } catch (error) {
    console.error("[translate route error]", error);
    return NextResponse.json(
      { error: "번역 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
