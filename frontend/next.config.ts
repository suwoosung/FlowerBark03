<<<<<<< HEAD
// next.config.ts
import type { NextConfig } from "next";

const nextConfig = {
  /* experimental 안에 넣지 말고, 밖으로 꺼내서 설정합니다. */
  allowedDevOrigins: ["192.168.10.33"], 
} as any; // 타입 오류를 방지하기 위해 as any를 추가합니다.

export default nextConfig;
=======
import type { NextConfig } from "next";

const nextConfig = {
  allowedDevOrigins: ["192.168.10.33"],
} satisfies NextConfig;

export default nextConfig;
>>>>>>> origin/hmh
