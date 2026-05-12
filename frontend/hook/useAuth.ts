import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
// logout 액션이 authStore에 정의되어 있다고 가정합니다.
import { setAuth, logout as logoutAction } from '@/store/features/auth/authStore';

export const useAuth = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // 1. 리덕스 스토어에서 로그인 여부와 유저 정보를 모두 가져옵니다.
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  /**
   * 로그인 로직
   */
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      if (!response.ok) throw new Error('로그인 실패');

      const data = await response.json();
      
      // 서버 응답에 token과 user 정보가 포함되어 있다고 가정합니다.
      if (data.token) {
        dispatch(setAuth(data)); 
        localStorage.setItem('token', data.token);
      }
    } catch (error) {
      console.error("로그인 에러:", error);
      throw error; // 컴포넌트에서 에러 처리를 할 수 있도록 던져줍니다.
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 로그아웃 로직
   */
  const logout = () => {
    // 1. 리덕스 스토어 상태 초기화
    dispatch(logoutAction());
    // 2. 로컬스토리지 토큰 삭제
    localStorage.removeItem('token');
    // 3. (선택사항) 메인 페이지로 이동 등 추가 로직
    window.location.href = '/';
  };

  // 2. 컴포넌트에서 사용할 모든 값과 함수를 반환합니다.
  return { login, logout, isLoading, isLoggedIn, user }; 
};