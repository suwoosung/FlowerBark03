import { NextRequest, NextResponse } from "next/server";
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function GET(req: NextRequest) {
  try {
    const response = await serverAxios.get(`/community${req.nextUrl.search}`, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[community route error]", error);
    return NextResponse.json({ content: [], totalPages: 0 }, { status: 500 });
  }
}
