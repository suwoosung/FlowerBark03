import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import axios from "axios";
import { API_BASE as SPRING_URL } from "@/lib/apiBase";

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    const { data, status } = await axios.get(`${SPRING_URL}/news`, {
      params: Object.fromEntries(req.nextUrl.searchParams),
      headers: accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : undefined,
    });

    return NextResponse.json(data, { status });
  } catch (err) {
    const status = axios.isAxiosError(err) ? err.response?.status : undefined;
    const data = axios.isAxiosError(err) ? err.response?.data : err;

    console.error("GET /api/news error:", status, data);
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
    const { data, status } = await axios.post(`${SPRING_URL}/news`, formData, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return NextResponse.json(data, { status });
  } catch (err) {
    const status = axios.isAxiosError(err) ? err.response?.status : undefined;
    const data = axios.isAxiosError(err) ? err.response?.data : err;

    console.error("POST /api/news error:", status, data);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
