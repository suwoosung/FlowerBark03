"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import LoadingBox from "@/components/common/LoadingBox";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";

interface User {
  userId: number;
  username: string;
  email: string;
  createdAt: string;
  status: "활성" | "차단";
  role: "일반" | "관리자";
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // =========================
  // DATA FETCH
  // =========================
  useEffect(() => {
    fetchUsers(currentPage, keyword);
  }, [currentPage, keyword]);

  const fetchUsers = async (page: number, kw: string) => {
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users?page=${page - 1}&size=10${kw ? `&keyword=${kw}` : ""}`
      );

      const data = await res.json();

      setUsers(data.content ?? []);
      setTotalPages(data.totalPages ?? 1);
    } catch (err) {
      console.error("유저 로딩 실패", err);

      setUsers(
        Array.from({ length: 7 }, (_, i) => ({
          userId: i + 1,
          username: `임시${i + 1}`,
          email: "temp@naver.com",
          createdAt: "05:21",
          status: "활성",
          role: "일반",
        }))
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SEARCH
  // =========================
  const handleSearch = () => {
    setCurrentPage(1);
    setKeyword(searchInput);
  };

  // =========================
  // STATUS CHANGE
  // =========================
  const handleBlock = async (userId: number, currentStatus: User["status"]) => {
    const newStatus: User["status"] =
      currentStatus === "활성" ? "차단" : "활성";

    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${userId}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      setUsers((prev) =>
        prev.map((u) =>
          u.userId === userId ? { ...u, status: newStatus } : u
        )
      );
    } catch (err) {
      console.error("상태 변경 실패", err);
    }
  };

  // =========================
  // ROLE UPDATE
  // =========================
  const handleRoleChange = async () => {
    if (!selectedUser) return;

    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${selectedUser.userId}/role`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: selectedUser.role }),
        }
      );

      setUsers((prev) =>
        prev.map((u) =>
          u.userId === selectedUser.userId
            ? { ...u, role: selectedUser.role }
            : u
        )
      );

      setModalOpen(false);
    } catch (err) {
      console.error("권한 변경 실패", err);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen w-full bg-gray-100 flex">

      {/* SIDEBAR */}
      <aside className="w-[240px] bg-white border-r hidden md:block">
        <div className="p-5 font-bold text-lg">ADMIN</div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col overflow-hidden">

        <div className="flex-1 overflow-auto p-6">

          <h1 className="text-2xl font-bold mb-6">사용자 관리</h1>

          {/* SEARCH */}
          <div className="flex gap-2 mb-6">
            <Input
              placeholder="검색창"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button onClick={handleSearch}>검색</Button>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full text-sm text-center">

              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-3">유저번호</th>
                  <th>이름</th>
                  <th>이메일</th>
                  <th>가입시간</th>
                  <th>상태</th>
                  <th>등급</th>
                  <th>관리</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7}>
                      <LoadingBox text="로딩중..." />
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.userId} className="border-b hover:bg-gray-50">

                      <td className="p-3">
                        {String(user.userId).padStart(4, "0")}
                      </td>

                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.createdAt}</td>

                      <td>
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            user.status === "활성"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-500"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td>{user.role}</td>

                      <td>
                        <div className="flex gap-2 justify-center">

                          <Button
                            onClick={() => {
                              setSelectedUser(user);
                              setModalOpen(true);
                            }}
                          >
                            수정
                          </Button>

                          <Button
                            onClick={() =>
                              handleBlock(user.userId, user.status)
                            }
                          >
                            {user.status === "활성" ? "차단" : "해제"}
                          </Button>

                        </div>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>

            </table>

          </div>

          {/* PAGINATION */}
          <div className="mt-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>

        </div>

      </main>

      {/* MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="사용자 정보 수정"
      >
        {selectedUser && (
          <div className="flex flex-col gap-4">

            <select
              value={selectedUser.role}
              onChange={(e) =>
                setSelectedUser((prev) =>
                  prev ? { ...prev, role: e.target.value as User["role"] } : prev
                )
              }
              className="border p-2 rounded"
            >
              <option value="일반">일반</option>
              <option value="관리자">관리자</option>
            </select>

            <Button onClick={handleRoleChange}>
              저장
            </Button>

          </div>
        )}
      </Modal>

    </div>
  );
}