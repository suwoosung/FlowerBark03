import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD
=======
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";
>>>>>>> origin/hmh

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
<<<<<<< HEAD

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message || "로그인에 실패했습니다." },
        { status: response.status }
      );
    }

    const { accessToken, refreshToken } = data;

    const res = NextResponse.json(
      { accessToken, message: "로그인 성공" },
      { status: 200 }
    );

    // refreshToken은 httpOnly 쿠키에 저장 (XSS 방어)
    res.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 14, // 14일
    });

    return res;
=======
    const response = await serverAxios.post("/auth/login", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
>>>>>>> origin/hmh
  } catch (error) {
    console.error("[login route error]", error);
    return NextResponse.json(
      { message: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
