"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Pagination from "@/components/common/Pagination";
import clientAxios from "@/lib/clientAxios";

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

type TabType = "community" | "news";
type SortType = "Relevant" | "Latest" | "Top";

export default function PostList() {
  const router = useRouter();
  const searchParams = useSearchParams();
<<<<<<< HEAD
  const { isLoggedIn, token } = useSelector((state: RootState) => state.auth);
=======
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);
>>>>>>> origin/hmh

  const initialTab = (searchParams.get("tab") as TabType) || "community";
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [activeSort, setActiveSort] = useState<SortType>("Latest");
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    setCurrentPage(1);
    fetchPosts(1, activeTab, keyword, activeSort);
  }, [activeTab, keyword, activeSort]);

  useEffect(() => {
    fetchPosts(currentPage, activeTab, keyword, activeSort);
  }, [currentPage]);

  const fetchPosts = async (page: number, tab: TabType, kw: string, sort: SortType) => {
    setLoading(true);
    try {
      const endpoint = tab === "community" ? "/community" : "/news";
      const { data } = await clientAxios.get(endpoint, {
        params: {
          page: page - 1,
          size: 10,
          sort,
          ...(kw ? { keyword: kw } : {}),
        },
      });
      setPosts(data.content ?? []);
      setTotalPages(data.totalPages ?? 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setKeyword("");
    setSearchInput("");
    router.push(`/community?tab=${tab}`);
  };

  const handleSearch = () => setKeyword(searchInput);

  const handleLike = async (e: React.MouseEvent, postId: number) => {
    e.stopPropagation();
    if (!isLoggedIn) return alert("로그인이 필요합니다.");
    try {
      await clientAxios.post(
        `/community/${postId}/like`,
<<<<<<< HEAD
        {},
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
=======
        {}
>>>>>>> origin/hmh
      );
      setPosts((prev) =>
        prev.map((p) => p.postId === postId ? { ...p, likeCount: p.likeCount + 1 } : p)
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">게시판</h1>
        <p className="text-sm text-gray-400 mt-1">홈 &gt; 게시판</p>
      </div>

      <div className="max-w-3xl mx-auto w-full py-6 px-4 flex-1">

        <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
          {(["community", "news"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-white shadow text-gray-800"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab === "community" ? "커뮤니티" : "뉴스"}
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="검색어를 입력하세요"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2.5 bg-gray-800 text-white rounded-xl text-sm font-medium hover:bg-gray-700 transition"
          >
            검색
          </button>
          <button
            onClick={() => router.push("/community/create")}
            className="px-4 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition"
          >
            글쓰기
          </button>
        </div>

        <div className="flex gap-4 border-b border-gray-200 mb-6">
          {(["Relevant", "Latest", "Top"] as SortType[]).map((sort) => (
            <button
              key={sort}
              onClick={() => setActiveSort(sort)}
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
          <div className="py-20 text-center text-gray-400 text-sm">불러오는 중...</div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center text-gray-400 text-sm">게시글이 없습니다.</div>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div
                key={post.postId}
                onClick={() => router.push(`/community/${post.postId}?tab=${activeTab}`)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden"
              >
                {post.imageUrl ? (
                  <img src={post.imageUrl} alt="" className="w-full h-44 object-cover" />
                ) : (
                  <div className="w-full h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-300 text-4xl">
                    🖼
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-xs font-bold">
                      {post.username?.[0] ?? "U"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{post.username}</p>
                      <p className="text-xs text-gray-400">{post.createdAt?.slice(0, 10)}</p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-800 mb-1">{post.title}</p>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.content}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <button
                      onClick={(e) => handleLike(e, post.postId)}
                      className="flex items-center gap-1 hover:text-red-400 transition"
                    >
                      ❤️ {post.likeCount ?? 0}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); router.push(`/community/${post.postId}?tab=${activeTab}#comments`); }}
                      className="flex items-center gap-1 hover:text-blue-400 transition"
                    >
                      💬 {post.commentCount ?? 0}
                    </button>
                    <span>👁 {post.viewCount ?? 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6">
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </div>

      <Footer />
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
