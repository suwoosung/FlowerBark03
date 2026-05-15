import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

export async function POST(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { message: "리프레시 토큰이 없습니다." },
        { status: 401 }
      );
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/refresh`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${refreshToken}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message || "토큰 갱신 실패" },
        { status: response.status }
      );
    }

    const res = NextResponse.json(
      { accessToken: data.accessToken },
      { status: 200 }
    );

    // 새 refreshToken이 있으면 쿠키 갱신
    if (data.refreshToken) {
      res.cookies.set("refreshToken", data.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 14,
      });
    }

    return res;
=======
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const response = await serverAxios.post("/auth/refresh", undefined, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
>>>>>>> origin/hmh
  } catch (error) {
    console.error("[refresh route error]", error);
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
