import { NextRequest } from "next/server";
import {
  axiosErrorResponse,
  cookieHeader,
  jsonWithSetCookie,
  serverAxios,
} from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const response = await serverAxios.post(
      "/auth/refresh",
      {},
      { headers: cookieHeader(req) }
    );

    return jsonWithSetCookie(
      response.data,
      response.status,
      response.headers["set-cookie"]
    );
  } catch (error) {
    console.error("[refresh route error]", error);
    return axiosErrorResponse(error, "토큰 갱신에 실패했습니다.");
  }
}
