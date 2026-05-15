import { NextRequest, NextResponse } from "next/server";
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function DELETE(req: NextRequest) {
  try {
    const response = await serverAxios.delete("/user", {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[user route error]", error);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
