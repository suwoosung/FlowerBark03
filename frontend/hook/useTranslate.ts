import { useState } from "react";
import { useSelector } from "react-redux";
import clientAxios from "@/lib/clientAxios";
import { RootState } from "@/store/store";

export const useTranslate = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState("");
  const currentLang = useSelector((state: RootState) => state.settings.lang);

  const handleTranslate = async (text: string) => {
    if (!text) return;

    setIsLoading(true);

    try {
      const { data } = await clientAxios.post("/translate", {
        text,
        targetLang: currentLang,
      });

      setResult(data.result);
    } catch (error) {
      console.error("Spring Boot 통신 오류:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return { handleTranslate, isLoading, result };
};
