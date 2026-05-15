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
      "/auth/logout",
      {},
      { headers: cookieHeader(req) }
    );

    return jsonWithSetCookie(
      { message: "로그아웃 성공" },
      200,
      response.headers["set-cookie"]
    );
  } catch (error) {
    console.error("[logout route error]", error);
    return axiosErrorResponse(error, "로그아웃에 실패했습니다.");
  }
}
