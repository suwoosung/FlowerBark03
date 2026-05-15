import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD
=======
import serverAxios, { jsonResponse } from "@/lib/serverAxios";
>>>>>>> origin/hmh

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
<<<<<<< HEAD

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/find-password`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message || "비밀번호 찾기에 실패했습니다." },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
=======
    const response = await serverAxios.post("/auth/find-password", body);

    return jsonResponse(response);
>>>>>>> origin/hmh
  } catch (error) {
    console.error("[find-password route error]", error);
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
