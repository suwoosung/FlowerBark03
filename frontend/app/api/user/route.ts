import { NextRequest, NextResponse } from "next/server";
import { axiosErrorResponse, cookieHeader, serverAxios } from "@/lib/serverAxios";

export async function DELETE(req: NextRequest) {
  try {
    const { data, status } = await serverAxios.delete("/user", {
      headers: cookieHeader(req),
    });

    return NextResponse.json(data ?? { message: "탈퇴 완료" }, { status });
  } catch (error) {
    console.error("[user route error]", error);
    return axiosErrorResponse(error, "회원 탈퇴 중 오류가 발생했습니다.");
  }
}
