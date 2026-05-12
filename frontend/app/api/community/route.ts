import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.search;

  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/community${params}`);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    return NextResponse.json({ content: [], totalPages: 0 }, { status: 500 });
  }
}