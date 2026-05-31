"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Pagination from "@/components/common/Pagination";
import {
  BoardType,
  SortType,
  getPostList,
  likePost,
} from "@/lib/api/communityApi";

interface Post {
  postId: number;
  title: string;
  content: string;
  username: string;
  createdAt: string;
  viewCount: number;
  commentCount: number;
  likeCount: number;
  imageUrl?: string;
}

const isJapanese = (text: string) => /[\u3040-\u30FF]/.test(text);

const getImageSrc = (imageUrl?: string) => {
  if (!imageUrl) return "";
  if (imageUrl.startsWith("http")) return imageUrl;

  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api";
  const apiBase = rawUrl.replace(/\/+$/, "");
  const base = apiBase.endsWith("/api") ? apiBase : `${apiBase}/api`;
  let path = imageUrl.replace(/\\/g, "/");

  path = path
    .replace("/images/community/community", "/uploads/community")
    .replace("/images/community", "/uploads/community")
    .replace("/uploads/uploads", "/uploads")
    .replace(/\/{2,}/g, "/");

  if (!path.startsWith("/uploads")) {
    path = `/uploads${path.startsWith("/") ? "" : "/"}${path}`;
  }

  const hasApi = base.endsWith("/api") || path.startsWith("/api");
  const contextPath = hasApi ? "" : "/api";

  return `${base}${contextPath}${path}`;
};

export default function PostList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn } = useSelector((state: RootState) => state.auth); // ✅ token 제거

  const initialTab: BoardType = searchParams.get("type") === "2" ? "2" : "1";

  const [activeTab, setActiveTab] = useState<BoardType>(initialTab);
  const [activeSort, setActiveSort] = useState<SortType>("Latest");
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");

  const fetchPosts = useCallback(
    async (page: number, tab: BoardType, kw: string, sort: SortType) => {
      setLoading(true);
      try {
        const data = await getPostList({
          page: page - 1,
          size: 10,
          sort,
          keyword: kw,
          type: tab,
          lang: isJapanese(kw) ? "jp" : "ko", // ✅ token 제거
        });

        setPosts(data.content ?? []);
        setTotalPages(data.totalPages ?? 1);
      } catch (err) {
        console.error("fetchPosts error:", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    },
    [] // ✅ token 의존성 제거
  );

  useEffect(() => {
    fetchPosts(currentPage, activeTab, keyword, activeSort);
  }, [currentPage, activeTab, keyword, activeSort, fetchPosts]);

  const handleSortChange = (sort: SortType) => {
    setActiveSort(sort);
    setCurrentPage(1);
  };

  const handleTabChange = (tab: BoardType) => {
    setActiveTab(tab);
    setKeyword("");
    setSearchInput("");
    setCurrentPage(1);
    router.push(`/community?type=${tab}`);
  };

  const handleSearch = () => {
    setKeyword(searchInput);
    setCurrentPage(1);
  };

  const handleLike = async (e: React.MouseEvent, postId: number) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      alert("로그인이 필요합니다.");
      return;
    }

    try {
      await likePost(postId, activeTab); // ✅ token 제거
      setPosts((prev) =>
        prev.map((post) =>
          post.postId === postId
            ? { ...post, likeCount: (post.likeCount ?? 0) + 1 }
            : post
        )
      );
    } catch (err) {
      console.error("likePost error:", err);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800" data-i18n="board">게시판</h1>
        <p className="text-sm text-gray-400 mt-1" data-i18n="breadcrumbBoard">홈 &gt; 게시판</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-6 px-4 flex-1">
        <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
          {(["1", "2"] as BoardType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-white shadow text-gray-800"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <span data-i18n={tab === "1" ? "community" : "news"}>
                {tab === "1" ? "커뮤니티" : "뉴스"}
              </span>
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="検索語を入力 / 검색어를 입력하세요"
            data-i18n-placeholder="searchInputLong"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2.5 bg-gray-800 text-white rounded-xl text-sm font-medium hover:bg-gray-700"
          >
            <span data-i18n="search">검색</span>
          </button>
          <button
            onClick={() => router.push(`/community/create?type=${activeTab}`)}
            className="px-4 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600"
          >
            <span data-i18n="writePost">글쓰기</span>
          </button>
        </div>

        <div className="flex gap-4 border-b border-gray-200 mb-6">
          {(["Relevant", "Latest", "Top"] as SortType[]).map((sort) => (
            <button
              key={sort}
              onClick={() => handleSortChange(sort)}
              className={`pb-2.5 text-sm font-medium border-b-2 -mb-px transition ${
                activeSort === sort
                  ? "border-gray-800 text-gray-800"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {sort}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-20 text-center text-gray-400 text-sm" data-i18n="loading">
            {isJapanese(keyword) ? "読み込み中..." : "불러오는 중..."}
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center text-gray-400 text-sm" data-i18n="noPosts">
            {isJapanese(keyword) ? "投稿がありません。" : "게시글이 없습니다."}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div
                key={post.postId}
                onClick={() =>
                  router.push(`/community/${post.postId}?type=${activeTab}`)
                }
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden"
              >
                {post.imageUrl && getImageSrc(post.imageUrl) && (
                  <img
                    src={getImageSrc(post.imageUrl)}
                    className="w-full h-auto block"
                    alt="post"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
                <div className="p-4">
                  <p className="font-bold text-lg" data-realtime-translate>{post.title}</p>
                  <p className="text-sm text-gray-500 line-clamp-2" data-realtime-translate>
                    {post.content}
                  </p>
                  <div className="flex gap-4 text-xs text-gray-400 mt-3">
                    <button onClick={(e) => handleLike(e, post.postId)}>
                      <span data-i18n="like">좋아요</span> {post.likeCount ?? 0}
                    </button>
                    <span>
                      <span data-i18n="comments">댓글</span> {post.commentCount ?? 0}
                    </span>
                    <span>
                      <span data-i18n="views">조회</span> {post.viewCount ?? 0}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}