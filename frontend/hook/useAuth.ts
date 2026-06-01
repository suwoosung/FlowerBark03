import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setAuth, logout as logoutAction } from '@/store/features/auth/authStore';
import clientAxios from '@/lib/clientAxios';

export const useAuth = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  const login = async (userId: string, password: string) => {
    setIsLoading(true);

    try {
      const response = await clientAxios.post('/auth/login', {
        userId,
        password,
      });

      const data = response.data;

      if (!data) {
        throw new Error('서버 응답 없음');
      }

      dispatch(setAuth({
        token: data.accessToken ?? null,
        user: {
          id: data.user?.id,
          userId: data.user?.userId,
          name: data.user?.name,
          nickname: data.user?.nickname ?? data.user?.name,  // ✅ nickname 우선
          email: data.user?.email ?? null,
          roleId: data.user?.roleId ?? 1,  // ✅ roleId 추가 (기본값 1: 일반유저)
        },
      }));

      if (typeof window !== "undefined" && data.accessToken) {
        localStorage.setItem("accessToken", data.accessToken);
      }

    } catch (error) {
      console.error("로그인 에러:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await clientAxios.post('/auth/logout');
    } catch (e) {
      console.warn("서버 로그아웃 실패:", e);
    }

    // 클라이언트 토큰 정리
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
    }

    dispatch(logoutAction());
    window.location.href = '/';
  };

  return { login, logout, isLoading, isLoggedIn, user };
};