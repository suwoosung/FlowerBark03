"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

import clientAxios from "@/lib/clientAxios";
import { setAuth } from "@/store/features/auth/authStore";

export default function OAuth2SuccessPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const initializeUser = async () => {
      try {
        /**
         * 서버 쿠키(accessToken)를 기반으로
         * 현재 로그인 사용자 정보 요청
         */
        const response = await clientAxios.get("/auth/me");

        const user = response.data;

        /**
         * Redux 저장용 사용자 객체 변환
         */
        const userData = {
          uid: String(user.id),
          nickname: user.name,
          email: user.email ?? "",
          roles: user.roles ?? [],
          avatarUrl: user.profile ?? "",
          createdAt: "",
        };

        /**
         * Redux 로그인 상태 저장
         */
        dispatch(
          setAuth({
            token: null,
            user: userData,
          })
        );

        /**
         * 메인 페이지 이동
         */
        router.replace("/");
      } catch (error) {
        console.error("OAuth2 사용자 초기화 실패:", error);

        router.replace("/login");
      }
    };

    initializeUser();
  }, [dispatch, router]);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-lg font-semibold">
        카카오 로그인 처리 중입니다...
      </div>
    </main>
  );
}
