import { NextRequest, NextResponse } from "next/server";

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