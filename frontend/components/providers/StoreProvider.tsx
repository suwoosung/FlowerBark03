"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, AppStore } from "@/store/store"; // store 설정 파일 경로

interface Props {
  children: React.ReactNode;
}

export default function StoreProvider({ children }: Props) {
  // useRef를 사용해 클라이언트 측에서 단 한 번만 스토어가 생성되도록 보장합니다.
  // 페이지 이동 시 스토어가 재설정되는 것을 방지합니다.
  const storeRef = useRef<AppStore>(undefined);

  if (!storeRef.current) {
    // 싱글톤 패턴으로 스토어 인스턴스 생성
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}