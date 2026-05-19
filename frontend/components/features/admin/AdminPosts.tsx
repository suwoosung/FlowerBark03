"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import LoadingBox from "@/components/common/LoadingBox";
import Pagination from "@/components/common/Pagination";
import clientAxios from "@/lib/clientAxios";

interface AdminPost {
  postId: number;
  title: string;
  content: string;
  username: string | null;
  createdAt: string;
  type: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
}

export default function AdminPosts() {
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

      try {
        const { data } = await clientAxios.get("/admin/posts", {
          params: { page: currentPage - 1, size: 10, ...(keyword ? { keyword } : {}) },
        });

        setPosts(data.content ?? []);
        setTotalPages(data.totalPages ?? 1);
      } catch (err) {
        console.error("게시글 목록 조회 실패", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    void fetchPosts();
  }, [currentPage, keyword]);

  const handleSearch = () => {
    setCurrentPage(1);
    setKeyword(searchInput.trim());
  };

  const handleDelete = async (post: AdminPost) => {
    if (!window.confirm(`"${post.title}" 게시글을 삭제할까요?`)) {
      return;
    }

    await clientAxios.delete(`/admin/posts/${post.postId}`);
    setPosts((prev) => prev.filter((item) => item.postId !== post.postId));
  };

  return (
    <div className="flex flex-1 flex-col p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">게시글 관리</h1>
        <p className="mt-1 text-sm text-slate-500">커뮤니티와 뉴스 게시글을 관리합니다.</p>
      </div>

      <div className="mb-5 flex max-w-xl gap-2">
        <Input
          placeholder="제목, 내용, 작성자 검색"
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
              <th>구분</th>
              <th>제목</th>
              <th>작성자</th>
              <th>작성일</th>
              <th>조회</th>
              <th>좋아요</th>
              <th>댓글</th>
              <th className="text-center">관리</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9}>
                  <LoadingBox text="게시글을 불러오는 중..." />
                </td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-10 text-center text-slate-400">
                  게시글이 없습니다.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.postId} className="border-b last:border-b-0 hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-700">{post.postId}</td>
                  <td>{post.type}</td>
                  <td className="max-w-xs truncate font-semibold text-slate-800">{post.title}</td>
                  <td>{post.username ?? "-"}</td>
                  <td>{post.createdAt}</td>
                  <td>{post.viewCount}</td>
                  <td>{post.likeCount}</td>
                  <td>{post.commentCount}</td>
                  <td>
                    <div className="flex justify-center">
                      <Button variant="outline" onClick={() => handleDelete(post)}>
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

      <div className="mt-4">
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>
    </div>
  );
}
