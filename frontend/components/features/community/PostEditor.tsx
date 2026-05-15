"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
<<<<<<< HEAD
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
=======
>>>>>>> origin/hmh
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import clientAxios from "@/lib/clientAxios";

interface Props {
  mode: "create" | "edit";
  postId?: string;
}

export default function PostEditor({ mode, postId }: Props) {
  const router = useRouter();
<<<<<<< HEAD
  const { token } = useSelector((state: RootState) => state.auth);
=======
>>>>>>> origin/hmh
  const [form, setForm] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "edit" && postId) fetchPost();
  }, [mode, postId]);

  const fetchPost = async () => {
    try {
      const { data } = await clientAxios.get(`/community/${postId}`);
      setForm({ title: data.title, content: data.content });
    } catch (err) {
      console.error("게시글 로딩 실패", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError("제목과 내용을 모두 입력해주세요.");
      return;
    }
    setLoading(true);
    setError("");
    try {
<<<<<<< HEAD
      const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

      if (mode === "create") {
        await clientAxios.post("/community", form, { headers: authHeader });
        router.push("/community");
      } else {
        await clientAxios.put(`/community/${postId}`, form, { headers: authHeader });
=======
      if (mode === "create") {
        await clientAxios.post("/community", form);
        router.push("/community");
      } else {
        await clientAxios.put(`/community/${postId}`, form);
>>>>>>> origin/hmh
        router.push(`/community/${postId}`);
      }
    } catch (err: any) {
      setError(err.message || "처리 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-xl shadow p-6">
        <h1 className="text-xl font-bold text-gray-800 mb-6">
          {mode === "create" ? "게시글 작성" : "게시글 수정"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="제목"
            name="title"
            placeholder="제목을 입력하세요"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            required
          />

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">내용</label>
            <textarea
              placeholder="내용을 입력하세요"
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              rows={12}
              required
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                router.push(mode === "edit" ? `/community/${postId}` : "/community")
              }
            >
              취소
            </Button>
            <Button type="submit" loading={loading}>
              {mode === "create" ? "등록" : "수정완료"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
