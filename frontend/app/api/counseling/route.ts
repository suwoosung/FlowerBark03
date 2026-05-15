import { NextRequest, NextResponse } from "next/server";
<<<<<<< HEAD

export async function POST(req: NextRequest) {
  try {
    // 1. 클라이언트가 보낸 요청 본문(상담 내용 등)과 인증 헤더 추출
    const body = await req.json();
    const accessToken = req.headers.get("Authorization");

    // 2. Spring Boot 서버의 상담 엔드포인트로 요청 전달
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/counseling`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // 로그인된 사용자인 경우 토큰을 함께 보냄
        "Authorization": accessToken || "", 
      },
      body: JSON.stringify(body),
    });

    // 3. 백엔드 서버의 응답 데이터 파싱
    const data = await response.json();

    // 4. 백엔드의 상태 코드와 데이터를 그대로 클라이언트에 반환
    return NextResponse.json(data, { status: response.status });
    
  } catch (error) {
    console.error("[counseling route error]", error);
    return NextResponse.json(
      { message: "상담 서버와의 통신 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
=======
import serverAxios, { cookieHeader, jsonResponse } from "@/lib/serverAxios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await serverAxios.post("/counseling/chat", body, {
      headers: { Cookie: cookieHeader(req) },
    });

    return jsonResponse(response);
  } catch (error) {
    console.error("[counseling route error]", error);
    return NextResponse.json(
      { message: "상담 서버와 통신 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
>>>>>>> origin/hmh
