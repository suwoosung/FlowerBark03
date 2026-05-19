"use client";

import { BarChart3, FileText, Home, Users } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const menus = [
  { label: "대시보드", path: "/admin/dashboard", icon: BarChart3 },
  { label: "사용자 관리", path: "/admin/users", icon: Users },
  { label: "게시글 관리", path: "/admin/posts", icon: FileText },
];

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-60 flex-col border-r border-slate-200 bg-slate-950 text-white md:flex">
      <button
        type="button"
        onClick={() => router.push("/")}
        className="flex items-center gap-2 border-b border-slate-800 px-6 py-5 text-left text-lg font-bold transition hover:bg-slate-900"
      >
        <Home size={18} />
        FlowerBark Admin
      </button>

      <nav className="flex flex-1 flex-col gap-1 p-4">
        {menus.map((menu) => {
          const Icon = menu.icon;
          const active = pathname === menu.path;

          return (
            <button
              key={menu.path}
              type="button"
              onClick={() => router.push(menu.path)}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={17} />
              {menu.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
