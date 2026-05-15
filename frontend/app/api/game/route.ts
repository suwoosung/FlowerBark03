import { NextRequest, NextResponse } from "next/server";
import { axiosErrorResponse, cookieHeader, serverAxios } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, status } = await serverAxios.post("/game/results", body, {
      headers: cookieHeader(req),
    });

    return NextResponse.json(data, { status });
  } catch (error) {
    console.error("[game route error]", error);
    return axiosErrorResponse(error, "게임 데이터 처리 중 오류가 발생했습니다.");
  }
}
