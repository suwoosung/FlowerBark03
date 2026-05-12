import type { Config } from "tailwindcss";

const config: Config = {
  // Tailwind가 감시할 경로들입니다. 기반
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hook/**/*.{js,ts,jsx,tsx,mdx}", // 폴더명이 hook이므로 반드시 포함
  ],
  theme: {
    extend: {
      colors: {
        // 피그마 디자인에 자주 쓰이는 색상을 미리 정의하면 편합니다.
        "flower-dark": "#2f2f2f",
        "flower-green": "#5fb084",
        "flower-gray": "#4a4a4a",
      },
    },
  },
  plugins: [],
};
export default config;