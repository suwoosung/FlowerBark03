import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

// 회원 탈퇴
export async function DELETE(req: NextRequest) {
  const token = req.headers.get("Authorization");

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/user`, {
      method: "DELETE",
      headers: {
        Authorization: token ?? "",
      },
    });

    return NextResponse.json({ message: "탈퇴 완료" }, { status: res.status });
  } catch (err) {
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
=======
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
>>>>>>> origin/hmh
