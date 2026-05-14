import type { Metadata } from "next";
import "./globals.css";

import StoreProvider from "@/components/providers/StoreProvider";
import UserInfoInitializer from "@/components/providers/UserInfoInitializer";

export const metadata: Metadata = {
  title: "FlowerBark",
  description: "AI 통합 시스템 프로젝트",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full">

      <body className="min-h-screen w-full bg-white text-[#333333] antialiased">

        <StoreProvider>
          <UserInfoInitializer>

            {/* 전체 앱 컨테이너 */}
            <div className="flex min-h-screen flex-col w-full">
              {children}
            </div>

          </UserInfoInitializer>
        </StoreProvider>

      </body>
    </html>
  );
}