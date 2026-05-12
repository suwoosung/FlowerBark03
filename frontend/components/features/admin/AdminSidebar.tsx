"use client";

import { useRouter, usePathname } from "next/navigation";

const menus = [
  { label: "대시보드", path: "/dashboard", icon: "📊" },
  { label: "사용자 관리", path: "/users", icon: "👥" },
  { label: "문의하기", path: "/inquiry", icon: "💬" },
];

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="w-56 min-h-screen bg-gray-900 text-white flex flex-col">
      {/* 로고 */}
      <div
        onClick={() => router.push("/")}
        className="px-6 py-5 text-xl font-bold text-white cursor-pointer hover:opacity-80 transition border-b border-gray-700"
      >
        🌸 관리자
      </div>

      {/* 메뉴 */}
      <nav className="flex flex-col gap-1 p-4 flex-1">
        {menus.map((menu) => (
          <button
            key={menu.path}
            onClick={() => router.push(menu.path)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition text-left ${
              pathname === menu.path
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white"
            }`}
          >
            <span>{menu.icon}</span>
            <span>{menu.label}</span>
          </button>
        ))}
      </nav>

      {/* 하단 - 홈으로 */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={() => router.push("/")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:bg-gray-700 hover:text-white transition"
        >
          <span>🏠</span>
          <span>홈으로</span>
        </button>
      </div>
    </aside>
  );
}