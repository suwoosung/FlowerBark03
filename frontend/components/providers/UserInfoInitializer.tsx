"use client";

import { useEffect, useState } from "react";
<<<<<<< HEAD
import { useDispatch } from "react-redux";
=======
>>>>>>> origin/hmh

export default function UserInfoInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
<<<<<<< HEAD
  const dispatch = useDispatch();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const initUser = async () => {
      try {
        // 🔥 Spring Boot 연동 예정 (예시)
        // const res = await fetch("http://localhost:8080/api/user/me", {
        //   credentials: "include",
        // });
        //
        // if (!res.ok) throw new Error("유저 정보 없음");
        //
        // const user = await res.json();
        // dispatch(setUser(user));

        console.log("User init 실행됨");

      } catch (error) {
        console.error("사용자 정보 초기화 실패:", error);

      } finally {
        // 🔥 중요: 반드시 1번만 true로 변경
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

  // 🔥 초기화 완료 전 로딩 UI (멈춤 방지 핵심)
=======
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setInitialized(true);
  }, []);

>>>>>>> origin/hmh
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
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
