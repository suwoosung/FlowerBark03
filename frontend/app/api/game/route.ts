import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

export async function POST(req: NextRequest) {
  try {
    // 1. 게임 결과 데이터(점수, 게임 모드 등)와 인증 토큰 추출
    const body = await req.json();
    const accessToken = req.headers.get("Authorization");

    // 2. Spring Boot 서버의 게임 관련 엔드포인트로 데이터 전송
    // 예: /api/v1/game/results 또는 /api/v1/game/session
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/game/results`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": accessToken || "",
      },
      body: JSON.stringify(body),
    });

    // 3. 백엔드 응답 확인
    const data = await response.json();

    // 4. 결과를 클라이언트에 그대로 전달
    return NextResponse.json(data, { status: response.status });

=======
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.post("/game/results", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
>>>>>>> origin/hmh
  } catch (error) {
    console.error("[game route error]", error);
    return NextResponse.json(
      { message: "게임 데이터 처리 중 서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
