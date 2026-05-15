import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

// 내 정보 조회
export async function GET(req: NextRequest) {
  const token = req.headers.get("Authorization");

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/user/profile`, {
      method: "GET",
      headers: {
        Authorization: token ?? "",
      },
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
=======
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function GET(req: NextRequest) {
  try {
    const response = await serverAxios.get("/auth/me", {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[user profile route error]", error);
>>>>>>> origin/hmh
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}

<<<<<<< HEAD
// 닉네임 수정
export async function PUT(req: NextRequest) {
  const token = req.headers.get("Authorization");
  const body = await req.json();

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/user/profile`, {
      method: "PUT",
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
>>>>>>> origin/hmh
