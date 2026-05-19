import { NextRequest, NextResponse } from "next/server";
import clientAxios from "@/lib/clientAxios";

export async function GET(req: NextRequest) {
  try {
    const { data, status } = await clientAxios.get("/community", {
      params: Object.fromEntries(req.nextUrl.searchParams),
    });

    return NextResponse.json(data, { status });
  } catch (err) {
    console.error("GET /api/community error:", err);
    return NextResponse.json({ content: [], totalPages: 0 }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const { data, status } = await clientAxios.post("/community", formData);

    return NextResponse.json(data, { status });
  } catch (err) {
    console.error("POST /api/community error:", err);
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
