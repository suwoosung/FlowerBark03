"use client";

import { useEffect, useState } from "react";
import { BookOpen, FileText, MessageSquare, Users } from "lucide-react";
import LoadingBox from "@/components/common/LoadingBox";
import clientAxios from "@/lib/clientAxios";

interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalDiaries: number;
  totalInquiries: number;
  todayVisitors: number;
}

const statItems = [
  { key: "totalUsers", label: "전체 사용자", icon: Users },
  { key: "totalPosts", label: "전체 게시글", icon: FileText },
  { key: "totalDiaries", label: "활성 일기", icon: BookOpen },
  { key: "totalInquiries", label: "문의", icon: MessageSquare },
] as const;

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await clientAxios.get<Stats>("/admin/stats");
        setStats(data);
      } catch (err) {
        console.error("관리자 통계 조회 실패", err);
        setError("통계를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    void fetchStats();
  }, []);

  return (
    <div className="flex flex-1 flex-col p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">관리자 대시보드</h1>
        <p className="mt-1 text-sm text-slate-500">서비스 운영 현황을 확인합니다.</p>
      </div>

      {loading ? (
        <LoadingBox text="통계를 불러오는 중..." />
      ) : error ? (
        <div className="rounded-lg border border-red-100 bg-white p-8 text-sm text-red-500">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {statItems.map((item) => {
            const Icon = item.icon;
            const value = stats?.[item.key] ?? 0;

            return (
              <div key={item.key} className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-500">{item.label}</p>
                  <Icon size={18} className="text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{value.toLocaleString()}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
