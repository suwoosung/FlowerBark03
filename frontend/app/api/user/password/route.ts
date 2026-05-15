import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

// 비밀번호 변경
export async function PUT(req: NextRequest) {
  const token = req.headers.get("Authorization");
  const body = await req.json();

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/user/password`, {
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
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.put("/user/password", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[user password route error]", error);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
>>>>>>> origin/hmh
