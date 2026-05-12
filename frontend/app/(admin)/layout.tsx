"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "대시보드", href: "/dashboard" },
    { name: "회원 관리", href: "/users" },
    { name: "문의 내역", href: "/inquiry" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 사이드바 */}
      <aside className="w-64 bg-slate-800 text-white hidden md:block">
        <div className="p-6 text-xl font-bold border-b border-slate-700">
          관리자 모드
        </div>
        <nav className="mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-6 py-3 transition ${
                pathname === item.href ? "bg-blue-600" : "hover:bg-slate-700"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* 메인 컨텐츠 영역 */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}