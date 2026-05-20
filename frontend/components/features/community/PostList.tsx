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

/**
 * 백엔드 server.servlet.context-path=/api 환경에 맞춘 이미지 보정 함수
 */
const getImageSrc = (imageUrl?: string) => {
  if (!imageUrl) return "";

  // 1. 이미 완전한 URL 구조라면 그대로 반환
  if (imageUrl.startsWith("http")) return imageUrl;

  // 백엔드 기본 베이스 주소 설정 (환경변수 또는 로컬 기본값)
  const base = process.env.NEXT_PUBLIC_API_URL || "http://192.168.10.33:8081";

  // 역슬래시 치환
  let path = imageUrl.replace(/\\/g, "/");

  /**
   * 2. 백엔드 static 경로 매핑에 맞춰 쓰레기 경로 보정
   */
  path = path
    .replace("/images/community/community", "/uploads/community")
    .replace("/images/community", "/uploads/community")
    .replace("/uploads/uploads", "/uploads")
    .replace(/\/{2,}/g, "/");

  /**
   * 3. uploads 접두사 보정 및 context-path(/api) 추가
   */
  if (!path.startsWith("/uploads")) {
    path = `/uploads${path.startsWith("/") ? "" : "/"}${path}`;
  }

  // 백엔드 context-path 세팅(/api)에 맞춰 URL 중간에 중복되지 않게 /api를 끼워넣어 줍니다.
  const hasApi = base.endsWith("/api") || path.startsWith("/api");
  const contextPath = hasApi ? "" : "/api";

  return `${base}${contextPath}${path}`;
};

export default function PostList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoggedIn, token } = useSelector((state: RootState) => state.auth);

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
          token: token ?? undefined,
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
    [token]
  );

  // 💡 [변경 포인트 1] 두 개로 쪼개져 서로 충돌하던 useEffect를 하나로 깔끔하게 통합했습니다.
  // 이로 인해 state 변경 타이밍이 꼬여 빈 src를 순간적으로 렌더링하던 현상이 방지됩니다.
  useEffect(() => {
    fetchPosts(currentPage, activeTab, keyword, activeSort);
  }, [currentPage, activeTab, keyword, activeSort, fetchPosts]);

  // 💡 [변경 포인트 2] 정렬 조건이 바뀔 때도 페이지를 1로 안전하게 돌려줍니다.
  const handleSortChange = (sort: SortType) => {
    setActiveSort(sort);
    setCurrentPage(1);
  };

  const handleTabChange = (tab: BoardType) => {
    setActiveTab(tab);
    setKeyword("");
    setSearchInput("");
    setCurrentPage(1); // 💡 탭이 바뀌면 1페이지부터 보여주도록 초기화
    router.push(`/community?type=${tab}`);
  };

  const handleSearch = () => {
    setKeyword(searchInput);
    setCurrentPage(1); // 💡 검색어를 입력했을 때도 1페이지부터 검색 결과가 나오도록 초기화
  };

  const handleLike = async (e: React.MouseEvent, postId: number) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      alert("로그인이 필요합니다.");
      return;
    }

    try {
      await likePost(postId, token ?? undefined, activeTab);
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
            placeholder="검색어를 입력하세요"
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
              onClick={() => handleSortChange(sort)} // 💡 수정된 정렬 핸들러 연결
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
          <div className="py-20 text-center text-gray-400 text-sm" data-i18n="loading">불러오는 중...</div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center text-gray-400 text-sm" data-i18n="noPosts">
            게시글이 없습니다.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div
                key={post.postId}
                onClick={() => router.push(`/community/${post.postId}?type=${activeTab}`)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden"
              >
                {/* 💡 post.imageUrl 구조 보정: 유효한 이미지 주소가 조립될 때만 태그 생성 */}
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
                  <p className="text-sm text-gray-500 line-clamp-2" data-realtime-translate>{post.content}</p>
                  <div className="flex gap-4 text-xs text-gray-400 mt-3">
                    <button onClick={(e) => handleLike(e, post.postId)}>
                      <span data-i18n="like">좋아요</span> {post.likeCount ?? 0}
                    </button>
                    <span><span data-i18n="comments">댓글</span> {post.commentCount ?? 0}</span>
                    <span><span data-i18n="views">조회</span> {post.viewCount ?? 0}</span>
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
