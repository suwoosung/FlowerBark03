import { NextRequest, NextResponse } from "next/server";
import { axiosErrorResponse, cookieHeader, serverAxios } from "@/lib/serverAxios";

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, status } = await serverAxios.put("/user/password", body, {
      headers: cookieHeader(req),
    });

    return NextResponse.json(data, { status });
  } catch (error) {
    console.error("[user password route error]", error);
    return axiosErrorResponse(error, "비밀번호 변경 중 오류가 발생했습니다.");
  }
}
