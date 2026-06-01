"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import clientAxios from "@/lib/clientAxios";
import { setAuth } from "@/store/features/auth/authStore";
import axios from "axios"; // 🌟 AxiosError 타입 검사를 위해 추가

// 백엔드 API 응답 인터페이스
interface AuthUserResponse {
  id: number;
  email?: string;
  name?: string;
  profile?: string;
  roles?: string[];
  roleId?: number;
}

export default function UserInfoInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      try {
        const { data } = await clientAxios.get<AuthUserResponse>("/auth/me");

        // 👑 권한 식별: API가 roleId를 제공하면 우선 사용하고, 없으면 roles 배열을 검사
        const hasAdminRole = data.roles?.some((role) =>
          role.toUpperCase().includes("ADMIN")
        );
        const determinedRoleId = data.roleId ?? (hasAdminRole ? 2 : 1); // 2: 관리자, 1: 일반유저

        dispatch(
          setAuth({
            token: null,
            user: {
              // 🌟 authStore.ts 규격에 존재하는 6개 필드 1:1 완벽 매핑
              id: data.id,                     // 🔑 number 타입 일치
              userId: data.email ? data.email.split("@")[0] : String(data.id), // DB: USER_ID
              name: data.name ?? "",            // DB: USER_NAME (원본명)
              nickname: data.name ?? "",         // 화면 노출용 별명
              email: data.email ?? null,        // string | null 타입 일치
              roleId: determinedRoleId,         // DB 권한 ID (1: 일반, 2: 관리자)
              roles: data.roles ?? [],
            },
          })
        );
      } catch (err) {
        // 🌟 [수정] 비로그인(401) 상태일 때는 에러 콘솔을 찍지 않고 조용히 넘깁니다.
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          // 비로그인 사용자는 자연스럽게 초기 상태(isLoggedIn: false) 유지
          console.log("ℹ️ 게스트 모드로 서비스를 시작합니다. (비로그인 상태)");
        } else {
          // 401 외에 진짜 서버가 터졌거나 연결이 안 되는 심각한 에러만 콘솔에 기록합니다.
          console.error("🚨 인증 정보 초기화 도중 예기치 못한 에러 발생:", err);
        }
      } finally {
        setInitialized(true);
      }
    };

    void initialize();
  }, [dispatch]);

  if (!initialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#4a4a4a] text-white">
        <div className="text-center">
          <div className="animate-pulse text-lg">로딩중...</div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}