"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import clientAxios from "@/lib/clientAxios";
import { setAuth } from "@/store/features/auth/authStore";

interface AuthUserResponse {
  id: number;
  email?: string;
  name?: string;
  profile?: string;
  roles?: string[];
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

        dispatch(
          setAuth({
            token: null,
            user: {
              uid: String(data.id),
              nickname: data.name ?? "",
              email: data.email ?? "",
              roles: data.roles ?? [],
              avatarUrl: data.profile ?? "",
              createdAt: "",
            },
          })
        );
      } catch {
        // 로그인하지 않은 사용자는 그대로 비로그인 상태로 진입합니다.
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
