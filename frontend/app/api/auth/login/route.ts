import { NextRequest } from "next/server";
import { axiosErrorResponse, jsonWithSetCookie, serverAxios } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.post("/auth/login", body);

    return jsonWithSetCookie(
      response.data,
      response.status,
      response.headers["set-cookie"]
    );
  } catch (error) {
    console.error("[login route error]", error);
    return axiosErrorResponse(error, "로그인에 실패했습니다.");
  }
}
