"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import clientAxios from "@/lib/clientAxios";
import { setAuth, logout } from "@/store/features/auth/authStore";

export default function UserInfoInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const initUser = async () => {
      try {

        // 쿠키 기반 인증 복원
        const response = await clientAxios.get("/auth/me");

        const user = response.data;

        // 사용자 정보 없으면 종료
        if (!user) {
          throw new Error("사용자 정보 없음");
        }

        // Redux 복원
        dispatch(
          setAuth({
            token: null,
            user: {
              uid: String(user.id),
              nickname: user.name,
              email: user.email,
              avatarUrl: user.profile ?? "",
              createdAt: "",
            },
          })
        );

        console.log("로그인 복원 성공");

      } catch (error) {

        console.log("비로그인 상태");

        // 인증 실패 시 로그아웃 상태 유지
        dispatch(logout());

      } finally {

        if (isMounted) {
          setInitialized(true);
        }
      }
    };

    initUser();

    return () => {
      isMounted = false;
    };

  }, [dispatch]);

  // 초기화 전 로딩 UI
  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#4a4a4a] text-white">
        <div className="text-center">
          <div className="animate-pulse text-lg">로딩중...</div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}