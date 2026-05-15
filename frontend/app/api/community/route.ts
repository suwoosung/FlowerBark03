import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

export async function GET(req: NextRequest) {
  const params = req.nextUrl.search;

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/community${params}`);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    return NextResponse.json({ content: [], totalPages: 0 }, { status: 500 });
  }
}
=======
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
>>>>>>> origin/hmh
