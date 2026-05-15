import { NextRequest, NextResponse } from "next/server";
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.post("/game/results", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[game route error]", error);
    return NextResponse.json(
      { message: "게임 데이터 처리 중 서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
