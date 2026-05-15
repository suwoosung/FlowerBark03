import { NextRequest, NextResponse } from "next/server";
import { axiosErrorResponse, cookieHeader, serverAxios } from "@/lib/serverAxios";

export async function GET(req: NextRequest) {
  try {
    const { data, status } = await serverAxios.get("/user/profile", {
      headers: cookieHeader(req),
    });

    return NextResponse.json(data, { status });
  } catch (error) {
    console.error("[user profile get route error]", error);
    return axiosErrorResponse(error, "프로필 조회 중 오류가 발생했습니다.");
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, status } = await serverAxios.put("/user/profile", body, {
      headers: cookieHeader(req),
    });

    return NextResponse.json(data, { status });
  } catch (error) {
    console.error("[user profile put route error]", error);
    return axiosErrorResponse(error, "프로필 수정 중 오류가 발생했습니다.");
  }
}
