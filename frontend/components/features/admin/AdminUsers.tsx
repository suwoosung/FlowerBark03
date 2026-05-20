"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import LoadingBox from "@/components/common/LoadingBox";
import Modal from "@/components/common/Modal";
import Pagination from "@/components/common/Pagination";
import clientAxios from "@/lib/clientAxios";

interface AdminUser {
  userNo: number;
  userId: string;
  username: string;
  email: string | null;
  createdAt: string;
  status: "ACTIVE" | "BLOCKED";
  roleId: 1 | 2;
  roleName: "ROLE_USER" | "ROLE_ADMIN";
}

const roleLabel = (roleId: number) => (roleId === 2 ? "관리자" : "일반");
const statusLabel = (status: AdminUser["status"]) =>
  status === "BLOCKED" ? "차단" : "활성";

export default function AdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<1 | 2>(1);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);

      try {
        const { data } = await clientAxios.get("/admin/users", {
          params: { page: currentPage - 1, size: 10, ...(keyword ? { keyword } : {}) },
        });

        setUsers(data.content ?? []);
        setTotalPages(data.totalPages ?? 1);
      } catch (err) {
        console.error("사용자 목록 조회 실패", err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    void fetchUsers();
  }, [currentPage, keyword]);

  const handleSearch = () => {
    setCurrentPage(1);
    setKeyword(searchInput.trim());
  };

  const openRoleModal = (user: AdminUser) => {
    setSelectedUser(user);
    setSelectedRoleId(user.roleId);
    setModalOpen(true);
  };

  const handleRoleChange = async () => {
    if (!selectedUser) {
      return;
    }

    await clientAxios.patch(`/admin/users/${selectedUser.userNo}/role`, {
      roleId: selectedRoleId,
    });

    setUsers((prev) =>
      prev.map((user) =>
        user.userNo === selectedUser.userNo
          ? {
              ...user,
              roleId: selectedRoleId,
              roleName: selectedRoleId === 2 ? "ROLE_ADMIN" : "ROLE_USER",
            }
          : user
      )
    );
    setModalOpen(false);
  };

  const handleStatusToggle = async (user: AdminUser) => {
    const nextStatus: AdminUser["status"] = user.status === "ACTIVE" ? "BLOCKED" : "ACTIVE";

    await clientAxios.patch(`/admin/users/${user.userNo}/status`, {
      status: nextStatus,
    });

    setUsers((prev) =>
      prev.map((item) => (item.userNo === user.userNo ? { ...item, status: nextStatus } : item))
    );
  };

  return (
    <div className="flex flex-1 flex-col p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">사용자 관리</h1>
        <p className="mt-1 text-sm text-slate-500">사용자 권한과 계정 상태를 관리합니다.</p>
      </div>

      <div className="mb-5 flex max-w-xl gap-2">
        <Input
          placeholder="아이디, 이름, 이메일 검색"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && handleSearch()}
        />
        <Button onClick={handleSearch}>검색</Button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-500">
            <tr>
              <th className="p-3">번호</th>
              <th>아이디</th>
              <th>이름</th>
              <th>이메일</th>
              <th>가입일</th>
              <th>상태</th>
              <th>권한</th>
              <th className="text-center">관리</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8}>
                  <LoadingBox text="사용자를 불러오는 중..." />
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-10 text-center text-slate-400">
                  사용자가 없습니다.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.userNo} className="border-b last:border-b-0 hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-700">{user.userNo}</td>
                  <td>{user.userId}</td>
                  <td>{user.username}</td>
                  <td>{user.email ?? "-"}</td>
                  <td>{user.createdAt}</td>
                  <td>
                    <span
                      className={`rounded px-2 py-1 text-xs font-semibold ${
                        user.status === "ACTIVE"
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {statusLabel(user.status)}
                    </span>
                  </td>
                  <td>{roleLabel(user.roleId)}</td>
                  <td>
                    <div className="flex justify-center gap-2">
                      <Button variant="outline" onClick={() => openRoleModal(user)}>
                        권한
                      </Button>
                      <Button variant="outline" onClick={() => handleStatusToggle(user)}>
                        {user.status === "ACTIVE" ? "차단" : "해제"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="권한 변경">
        {selectedUser && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-slate-600">
              {selectedUser.userId} 계정의 권한을 변경합니다.
            </p>
            <select
              value={selectedRoleId}
              onChange={(event) => setSelectedRoleId(Number(event.target.value) as 1 | 2)}
              className="rounded border border-slate-200 p-2 text-sm"
            >
              <option value={1}>일반 사용자</option>
              <option value={2}>관리자</option>
            </select>
            <Button onClick={handleRoleChange}>저장</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
