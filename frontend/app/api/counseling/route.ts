import { NextRequest, NextResponse } from "next/server";
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.post("/counseling/chat", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[counseling route error]", error);
    return NextResponse.json(
      { message: "상담 서버와 통신 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
