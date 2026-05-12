"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";

interface DiaryEditorProps {
  mode: "create" | "edit";
  diaryId?: string; // 수정을 위해 diaryId 추가
  initialData?: { title: string; content: string };
}

export default function DiaryEditor({ mode, diaryId, initialData }: DiaryEditorProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  // 1. 초기 데이터 설정 (initialData가 들어오거나 모드가 바뀔 때)
  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({
        title: initialData.title,
        content: initialData.content,
      });
    }
  }, [mode, initialData]);

  const handleSubmit = async () => {
    try {
      if (mode === "create") {
        // API 호출: POST /api/diary
        console.log("새 일기 저장:", formData);
      } else {
        // API 호출: PUT /api/diary/${diaryId}
        console.log(`일기 ${diaryId} 수정:`, formData);
      }
      
      router.push("/diary");
      router.refresh(); // 데이터 갱신을 위해 페이지 리프레시
    } catch (error) {
      console.error("저장 실패:", error);
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="mb-2">
        <h2 className="text-xl font-bold text-gray-800">
          {mode === "create" ? "새 일기 작성" : "일기 수정하기"}
        </h2>
        {mode === "edit" && (
          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
            기존 기록을 수정하고 있습니다.
          </p>
        )}
      </div>

      <Input
        placeholder="제목을 입력하세요"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
      />

      <textarea
        className="w-full h-80 p-4 border border-gray-200 rounded-xl resize-none outline-none focus:ring-2 focus:ring-blue-100 transition-all text-gray-700 leading-relaxed"
        placeholder="오늘의 이야기를 기록해보세요..."
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
      />

      <div className="flex gap-3 mt-2">
        <Button 
          className="flex-1 py-3 text-gray-500 font-medium" 
          variant="outline" 
          onClick={() => router.back()}
        >
          취소
        </Button>
        <Button 
          className="flex-1 py-3 font-bold" 
          onClick={handleSubmit}
          disabled={!formData.title.trim() || !formData.content.trim()} // 빈 값 체크
        >
          {mode === "create" ? "일기 저장" : "수정 완료"}
        </Button>
      </div>
    </div>
  );
}