import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

export async function GET(req: NextRequest) {
  const params = req.nextUrl.search;

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/news${params}`);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
=======
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function GET(req: NextRequest) {
  try {
    const response = await serverAxios.get(`/news${req.nextUrl.search}`, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[news route error]", error);
>>>>>>> origin/hmh
    return NextResponse.json({ content: [], totalPages: 0 }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
<<<<<<< HEAD
  const token = req.headers.get("Authorization");

  // 관리자 권한 확인
  try {
    const meRes = await fetch(`${process.env.BACKEND_URL}/api/user/profile`, {
      headers: { Authorization: token ?? "" },
    });
    const me = await meRes.json();

    // 관리자가 아니면 403 반환
    if (me.role !== "ADMIN") {
      return NextResponse.json({ message: "관리자만 작성할 수 있습니다." }, { status: 403 });
    }

    // 관리자면 뉴스 생성 요청 전달
    const body = await req.json();
    const res = await fetch(`${process.env.BACKEND_URL}/api/news`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ?? "",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
=======
  try {
    const body = await req.json();
    const response = await serverAxios.post("/news", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[news route error]", error);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
>>>>>>> origin/hmh
