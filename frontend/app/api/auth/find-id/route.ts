import { NextRequest, NextResponse } from "next/server";
import { axiosErrorResponse, serverAxios } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, status } = await serverAxios.post("/auth/find-id", body);
    return NextResponse.json(data, { status });
  } catch (error) {
    console.error("[find-id route error]", error);
    return axiosErrorResponse(error, "아이디 찾기에 실패했습니다.");
  }
}
