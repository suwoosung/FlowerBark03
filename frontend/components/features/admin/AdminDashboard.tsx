"use client";

import { useEffect, useState } from "react";
import LoadingBox from "@/components/common/LoadingBox";

interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalInquiries: number;
  todayVisitors: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/stats`
      );
      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error("통계 로딩 실패", err);
      setStats({
        totalUsers: 1284,
        totalPosts: 342,
        totalInquiries: 57,
        todayVisitors: 128,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">대시보드</h1>

      {loading ? (
        <LoadingBox text="통계를 불러오는 중..." />
      ) : (
        <>
          {/* 통계 카드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "전체 회원수", value: stats?.totalUsers },
              { label: "전체 게시글수", value: stats?.totalPosts },
              { label: "문의수", value: stats?.totalInquiries },
              { label: "오늘 방문자", value: stats?.todayVisitors },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl shadow p-6">
                <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                <p className="text-3xl font-bold text-gray-800">
                  {item.value?.toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          {/* 그래프 2x2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {["그래프 1", "그래프 2"].map((label) => (
              <div key={label} className="bg-white rounded-xl shadow p-6">
                <h3 className="text-sm font-semibold text-gray-500 mb-4">{label}</h3>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                  그래프
                </div>
              </div>
            ))}
          </div>

          {/* 리스트 2x2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {["리스트 1", "리스트 2"].map((label) => (
              <div key={label} className="bg-white rounded-xl shadow p-6">
                <h3 className="text-sm font-semibold text-gray-500 mb-4">{label}</h3>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                  리스트
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}