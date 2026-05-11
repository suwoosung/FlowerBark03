"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import LoadingBox from "@/components/common/LoadingBox";
import Pagination from "@/components/common/Pagination";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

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
    const { isLoggedIn, token } = useSelector((state: RootState) => state.auth);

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
            const endpoint = tab === "community"
                ? `/api/community?page=${page - 1}&size=10&sort=${sort}${kw ? `&keyword=${kw}` : ""}`
                : `/api/news?page=${page - 1}&size=10&sort=${sort}${kw ? `&keyword=${kw}` : ""}`;

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`);
            const data = await response.json();
            setPosts(data.content ?? []);
            setTotalPages(data.totalPages ?? 1);
        } catch (err) {
            console.error("게시글 목록 로딩 실패", err);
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
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/community/${postId}/like`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
            });
            setPosts((prev) =>
                prev.map((p) =>
                    p.postId === postId ? { ...p, likeCount: p.likeCount + 1 } : p
                )
            );
        } catch (err) {
            console.error("좋아요 실패", err);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-[#fdfaf5]">
            <Header />

            <div className="max-w-lg mx-auto w-full py-6 px-4 flex-1">

                {/* 검색창 + 글쓰기 */}
                <div className="flex flex-col gap-2 mb-4">
                    {/* 검색창 + 검색버튼 */}
                    <div className="flex gap-2">
                        <Input
                            placeholder="검색창"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        />
                        <Button onClick={handleSearch}>검색</Button>
                    </div>

                    {/* 글쓰기 버튼 - 오른쪽 끝 */}
                    {isLoggedIn && activeTab === "community" && (
                        <div className="flex justify-end">
                            <Button onClick={() => router.push("/community/create")}>글쓰기</Button>
                        </div>
                    )}
                </div>

                {/* 정렬 탭 */}
                <div className="flex gap-6 border-b border-gray-200 mb-4">
                    {(["Relevant", "Latest", "Top"] as SortType[]).map((sort) => (
                        <button
                            key={sort}
                            onClick={() => setActiveSort(sort)}
                            className={`pb-2 text-sm font-medium transition border-b-2 -mb-px ${
                                activeSort === sort
                                    ? "border-gray-800 text-gray-800"
                                    : "border-transparent text-gray-400 hover:text-gray-600"
                            }`}
                        >
                            {sort}
                        </button>
                    ))}
                </div>

                {/* 게시글 피드 */}
                {loading ? (
                    <LoadingBox text="게시글을 불러오는 중..." />
                ) : posts.length === 0 ? (
                    <div className="py-20 text-center text-gray-400">게시글이 없습니다.</div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {posts.map((post) => (
                            <div
                                key={post.postId}
                                onClick={() => router.push(`/community/${post.postId}?tab=${activeTab}`)}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
                            >
                                {/* 이미지 영역 */}
                                {post.imageUrl ? (
                                    <img
                                        src={post.imageUrl}
                                        alt="게시글 이미지"
                                        className="w-full h-48 object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-48 bg-gray-300 flex items-center justify-center text-gray-400 text-sm">
                                        이미지
                                    </div>
                                )}

                                {/* 본문 영역 */}
                                <div className="p-4">
                                    {/* 작성자 + 날짜 */}
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-lg">🔔</span>
                                        <div>
                                            <p className="text-sm font-medium text-gray-800">{post.username}</p>
                                            <p className="text-xs text-gray-400">{post.createdAt?.slice(0, 10)}</p>
                                        </div>
                                    </div>

                                    {/* 제목 */}
                                    <p className="font-bold text-gray-800 mb-1">{post.title}</p>

                                    {/* 내용 미리보기 */}
                                    <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.content}</p>

                                    {/* 하트 / 댓글 / 좋아요 */}
                                    <div className="flex items-center gap-4 text-sm text-gray-400">
                                        {/* 하트 */}
                                        <button
                                            onClick={(e) => handleLike(e, post.postId)}
                                            className="flex items-center gap-1 hover:text-red-500 transition"
                                        >
                                            ❤️ <span>{post.likeCount ?? 0}</span>
                                        </button>

                                        {/* 댓글 */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                router.push(`/community/${post.postId}?tab=${activeTab}#comments`);
                                            }}
                                            className="flex items-center gap-1 hover:text-blue-500 transition"
                                        >
                                            💬 <span>{post.commentCount ?? 0}</span>
                                        </button>

                                        {/* 좋아요 */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleLike(e, post.postId);
                                            }}
                                            className="flex items-center gap-1 hover:text-blue-500 transition"
                                        >
                                            👍 <span>좋아요 {post.likeCount ?? 0}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>

            <Footer />
        </div>
    );
}