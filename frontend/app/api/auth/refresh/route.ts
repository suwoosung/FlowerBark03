import { NextRequest, NextResponse } from "next/server";
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const response = await serverAxios.post("/auth/refresh", undefined, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[refresh route error]", error);
    return NextResponse.json(
      { message: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
