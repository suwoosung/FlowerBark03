"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import LoadingBox from "@/components/common/LoadingBox";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";

interface Inquiry {
  inquiryId: number;
  title: string;
  username: string;
  createdAt: string;
  status: "답변대기" | "답변완료";
  content: string;
}

export default function AdminInquiry() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [replyText, setReplyText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [replyLoading, setReplyLoading] = useState(false);

  useEffect(() => {
    fetchInquiries(currentPage, keyword);
  }, [currentPage, keyword]);

  const fetchInquiries = async (page: number, kw: string) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/inquiries?page=${page - 1}&size=10${kw ? `&keyword=${kw}` : ""}`
      );
      const data = await response.json();
      setInquiries(data.content ?? []);
      setTotalPages(data.totalPages ?? 1);
    } catch (err) {
      console.error("문의 목록 로딩 실패", err);
      setInquiries(
        Array.from({ length: 5 }, (_, i) => ({
          inquiryId: i + 1,
          title: `문의 제목 ${i + 1}`,
          username: `사용자${i + 1}`,
          createdAt: "2026-05-11",
          status: i % 2 === 0 ? "답변대기" : "답변완료",
          content: `문의 내용 ${i + 1}입니다.`,
        }))
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    setKeyword(searchInput);
  };

  const handleReplyOpen = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setReplyText("");
    setModalOpen(true);
  };

  const handleReplySubmit = async () => {
    if (!selectedInquiry || !replyText.trim()) return;
    setReplyLoading(true);
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/inquiries/${selectedInquiry.inquiryId}/reply`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reply: replyText }),
        }
      );
      setInquiries((prev) =>
        prev.map((i) =>
          i.inquiryId === selectedInquiry.inquiryId
            ? { ...i, status: "답변완료" }
            : i
        )
      );
      setModalOpen(false);
    } catch (err) {
      console.error("답변 제출 실패", err);
    } finally {
      setReplyLoading(false);
    }
  };

  const handleDelete = async (inquiryId: number) => {
    if (!confirm("문의를 삭제하시겠습니까?")) return;
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/inquiries/${inquiryId}`,
        { method: "DELETE" }
      );
      setInquiries((prev) => prev.filter((i) => i.inquiryId !== inquiryId));
    } catch (err) {
      console.error("삭제 실패", err);
    }
  };

  return (
    <div className="flex flex-col flex-1 p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">문의하기 관리</h1>

      {/* 검색창 */}
      <div className="flex gap-2 mb-6">
        <Input
          placeholder="검색창"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <Button onClick={handleSearch}>검색</Button>
      </div>

      {/* 테이블 */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm text-center">
          <thead className="bg-gray-50 text-gray-500 border-b">
            <tr>
              <th className="py-3 px-4">번호</th>
              <th className="py-3 px-4 text-left">제목</th>
              <th className="py-3 px-4">작성자</th>
              <th className="py-3 px-4">작성일</th>
              <th className="py-3 px-4">상태</th>
              <th className="py-3 px-4">관리</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6}>
                  <LoadingBox text="문의 목록 불러오는 중..." />
                </td>
              </tr>
            ) : inquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-gray-400">
                  문의가 없습니다.
                </td>
              </tr>
            ) : (
              inquiries.map((inquiry, idx) => (
                <tr key={inquiry.inquiryId} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4 text-gray-400">
                    {(currentPage - 1) * 10 + idx + 1}
                  </td>
                  <td className="py-3 px-4 text-left text-gray-800">
                    {inquiry.title}
                  </td>
                  <td className="py-3 px-4 text-gray-500">{inquiry.username}</td>
                  <td className="py-3 px-4 text-gray-400">
                    {inquiry.createdAt?.slice(0, 10)}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      inquiry.status === "답변완료"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}>
                      {inquiry.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2 justify-center">
                      <Button
                        variant="outline"
                        onClick={() => handleReplyOpen(inquiry)}
                      >
                        답변
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => handleDelete(inquiry.inquiryId)}
                      >
                        삭제
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* 답변 모달 */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="문의 답변 작성"
      >
        {selectedInquiry && (
          <div className="flex flex-col gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                {selectedInquiry.title}
              </p>
              <p className="text-sm text-gray-500">{selectedInquiry.content}</p>
            </div>
            <textarea
              placeholder="답변 내용을 입력하세요"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={5}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
            />
            <Button onClick={handleReplySubmit} loading={replyLoading} fullWidth>
              답변 등록
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}