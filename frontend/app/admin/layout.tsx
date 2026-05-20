"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import AdminSidebar from "@/components/features/admin/AdminSidebar";
import { RootState } from "@/store/store";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const isAdmin = user?.roles?.includes("ROLE_ADMIN") ?? false;

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }

    if (!isAdmin) {
      router.replace("/unauthorized");
    }
  }, [isAdmin, isLoggedIn, router]);

  if (!isLoggedIn || !isAdmin) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">{children}</main>
    </div>
  );
}
