<<<<<<< HEAD
import { useState } from 'react';
import { useSelector } from 'react-redux'; // useSelector 추가
import { RootState } from '@/store/store'; // RootState 추가 (경로 확인 필요)

export const useTranslate = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  
  // 이제 useSelector와 RootState를 정상적으로 사용할 수 있습니다.
=======
import { useState } from "react";
import { useSelector } from "react-redux";
import clientAxios from "@/lib/clientAxios";
import { RootState } from "@/store/store";

export const useTranslate = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState("");
>>>>>>> origin/hmh
  const currentLang = useSelector((state: RootState) => state.settings.lang);

  const handleTranslate = async (text: string) => {
    if (!text) return;
<<<<<<< HEAD
    setIsLoading(true);

    try {
      // 주소를 Spring Boot 엔드포인트로 변경
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/translate`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          // 필요 시 인증 토큰 추가
          // 'Authorization': `Bearer ${accessToken}` 
        },
        body: JSON.stringify({ text, targetLang: currentLang }),
      });

      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      console.error("Spring Boot 통신 에러:", error);
=======

    setIsLoading(true);

    try {
      const { data } = await clientAxios.post("/translate", {
        text,
        targetLang: currentLang,
      });

      setResult(data.result);
    } catch (error) {
      console.error("Spring Boot 통신 오류:", error);
>>>>>>> origin/hmh
    } finally {
      setIsLoading(false);
    }
  };

  return { handleTranslate, isLoading, result };
<<<<<<< HEAD
};
=======
};
>>>>>>> origin/hmh
