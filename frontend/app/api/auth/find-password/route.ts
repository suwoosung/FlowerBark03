import { NextRequest, NextResponse } from "next/server";
import { axiosErrorResponse, serverAxios } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, status } = await serverAxios.post("/auth/find-password", body);
    return NextResponse.json(data, { status });
  } catch (error) {
    console.error("[find-password route error]", error);
    return axiosErrorResponse(error, "비밀번호 찾기에 실패했습니다.");
  }
}
