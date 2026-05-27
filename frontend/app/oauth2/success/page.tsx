"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

import clientAxios from "@/lib/clientAxios";
import { setAuth, UserProfile } from "@/store/features/auth/authStore";

export default function OAuth2SuccessPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const initializeUser = async () => {
      try {
        // URL 파라미터에서 토큰 추출
        const params = new URLSearchParams(window.location.search);
        const accessToken = params.get("accessToken");
        const refreshToken = params.get("refreshToken");
        const roles = params.get("roles");

        if (!accessToken) {
          router.replace("/login");
          return;
        }

        // 프론트 도메인(3000)에 직접 쿠키 저장
        document.cookie = `accessToken=${accessToken}; path=/; max-age=${30 * 60}`;
        document.cookie = `refreshToken=${refreshToken}; path=/; max-age=${7 * 24 * 60 * 60}`;
        document.cookie = `userRoles=${roles}; path=/; max-age=${30 * 60}`;

        // 사용자 정보 요청
        const response = await clientAxios.get("/auth/me");
        const user = response.data;

        const userData: UserProfile = {
          id: user.id,
          userId: user.userId,
          name: user.name,
          nickname: user.name,
          email: user.email ?? null,
          roleId: user.roleId,
          userStatus: user.userStatus,
        };

        dispatch(setAuth({ token: null, user: userData }));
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