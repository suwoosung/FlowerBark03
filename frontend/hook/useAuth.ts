import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setAuth, logout as logoutAction } from '@/store/features/auth/authStore';
import clientAxios from '@/lib/clientAxios';

export const useAuth = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  /**
   * 로그인
   * - axios 사용
   * - Spring Boot /api/auth/login 호출
   * - 쿠키 기반 인증 구조 (JWT는 서버가 Set-Cookie 처리)
   */
  const login = async (userId: string, password: string) => {
    setIsLoading(true);

    try {
      const response = await clientAxios.post('/auth/login', {
        userId,
        password,
      });

      const data = response.data;

      // 서버 응답 검증
      if (!data) {
        throw new Error('서버 응답 없음');
      }

      // 쿠키 기반 구조에서는 accessToken이 optional일 수 있음
      // (서버가 쿠키로만 내려주는 구조일 수도 있음)
      const userData = {
        uid: String(data.user?.id),
        nickname: data.user?.name,
        email: data.user?.email,
        avatarUrl: data.user?.profile ?? "",
        createdAt: "",
      };

      dispatch(setAuth({
<<<<<<< HEAD
        token: data.accessToken ?? null,
=======
        token: null,
>>>>>>> origin/hmh
        user: userData,
      }));

      

    } catch (error) {
      console.error("로그인 에러:", error);
      throw error;

    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 로그아웃
   * - 서버 쿠키 삭제 필요 시 /auth/logout 추가 호출 가능
   */
  const logout = async () => {
    try {
      await clientAxios.post('/auth/logout');
    } catch (e) {
      // 로그아웃 실패해도 클라이언트 상태는 초기화
      console.warn("서버 로그아웃 실패:", e);
    }

    dispatch(logoutAction());
    
    window.location.href = '/';
  };

  return { login, logout, isLoading, isLoggedIn, user };
<<<<<<< HEAD
};
=======
};
>>>>>>> origin/hmh
