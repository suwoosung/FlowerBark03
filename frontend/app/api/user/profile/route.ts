import { NextRequest, NextResponse } from "next/server";
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function GET(req: NextRequest) {
  try {
    const response = await serverAxios.get("/auth/me", {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[user profile route error]", error);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.put("/user/profile", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[user profile route error]", error);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
