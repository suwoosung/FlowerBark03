import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const accessToken = req.headers.get("Authorization");

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/diaries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": accessToken || "",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[diary route error]", error);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}