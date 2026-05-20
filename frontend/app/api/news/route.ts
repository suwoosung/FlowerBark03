import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import axios from "axios";

const SPRING_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081";

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { message: "로그인이 필요합니다." },
        { status: 401 }
      );
    }

    const { data, status } = await axios.get(`${SPRING_URL}/api/news`, { // ✅ /api 직접 추가
      params: Object.fromEntries(req.nextUrl.searchParams),
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return NextResponse.json(data, { status });
  } catch (err: any) {
    console.error("GET /api/news error:", err.response?.status, err.response?.data);
    return NextResponse.json({ content: [], totalPages: 0 }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { message: "로그인이 필요합니다." },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const { data, status } = await axios.post(`${SPRING_URL}/api/news`, formData, { // ✅ /api 직접 추가
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return NextResponse.json(data, { status });
  } catch (err: any) {
    console.error("POST /api/news error:", err.response?.status, err.response?.data);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}