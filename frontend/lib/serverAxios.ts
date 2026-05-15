import axios, { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";

export const serverAxios = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const cookieHeader = (req: NextRequest) => {
  const cookie = req.headers.get("cookie");
  return cookie ? { Cookie: cookie } : {};
};

export const axiosErrorResponse = (
  error: unknown,
  fallbackMessage = "서버 오류가 발생했습니다."
) => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return NextResponse.json(
      axiosError.response?.data ?? { message: fallbackMessage },
      { status: axiosError.response?.status ?? 500 }
    );
  }

  return NextResponse.json({ message: fallbackMessage }, { status: 500 });
};

export const jsonWithSetCookie = (
  data: unknown,
  status: number,
  setCookie?: string | string[]
) => {
  const response = NextResponse.json(data, { status });
  const cookies = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];

  cookies.forEach((cookie) => response.headers.append("Set-Cookie", cookie));

  return response;
};
