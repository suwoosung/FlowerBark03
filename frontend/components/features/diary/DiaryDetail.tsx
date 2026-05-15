"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DiaryEntry {
  id: number;
  title: string;
  content: string;
  date: string;
}

<<<<<<< HEAD
export default function DiaryCalendar() {
=======
interface DiaryDetailProps {
  diaryId?: string;
}

export default function DiaryCalendar({ diaryId: _diaryId }: DiaryDetailProps) {
>>>>>>> origin/hmh
  const router = useRouter();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // 더미 데이터
  const diaryData: DiaryEntry[] = [
    {
      id: 101,
      title: "Next.js 공부",
      content: "달력 기능을 만들었다.",
      date: "2026-05-10",
    },
    {
      id: 102,
      title: "운동 완료",
      content: "오랜만에 러닝 5km",
      date: "2026-05-15",
    },
    {
      id: 103,
      title: "일기장 완성",
      content: "뿌듯한 하루다.",
      date: "2026-05-20",
    },
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 이전/다음 달 이동
  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(year, month + offset, 1));
    setSelectedDate(null);
  };

  // 현재 달 정보
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  // 선택된 날짜의 일기 목록
  const selectedDiaries = diaryData.filter(
    (diary) => diary.date === selectedDate
  );

  // 오늘 날짜
  const todayStr = new Date().toISOString().split("T")[0];

  // 날짜 클릭
  const handleDateClick = (day: number) => {
    const formattedDate = `${year}-${String(month + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;

    setSelectedDate(formattedDate);
  };

  // 상세 페이지 이동
  const handleDiaryDetail = (diaryId: number) => {
    router.push(`/diary/${diaryId}`);
  };

  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto">
      {/* 달력 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        {/* 헤더 */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-xl text-gray-800">
            {year}년 {month + 1}월
          </h3>

          <div className="flex gap-1">
            <button
              onClick={() => changeMonth(-1)}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ChevronLeft
                size={20}
                className="text-gray-600"
              />
            </button>

            <button
              onClick={() => changeMonth(1)}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ChevronRight
                size={20}
                className="text-gray-600"
              />
            </button>
          </div>
        </div>

        {/* 요일 */}
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {["일", "월", "화", "수", "목", "금", "토"].map(
            (day, index) => (
              <div
                key={day}
                className={`py-2 font-bold
                  ${
                    index === 0
                      ? "text-red-400"
                      : index === 6
                      ? "text-blue-400"
                      : "text-gray-400"
                  }
                `}
              >
                {day}
              </div>
            )
          )}

          {/* 빈칸 */}
          {Array.from({
            length: firstDayOfMonth,
          }).map((_, index) => (
            <div key={`empty-${index}`} />
          ))}

          {/* 날짜 */}
          {Array.from({
            length: daysInMonth,
          }).map((_, index) => {
            const day = index + 1;

            const dateStr = `${year}-${String(
              month + 1
            ).padStart(2, "0")}-${String(day).padStart(
              2,
              "0"
            )}`;

            const hasDiary = diaryData.some(
              (diary) => diary.date === dateStr
            );

            const isSelected =
              selectedDate === dateStr;

            const isToday = todayStr === dateStr;

            return (
              <div
                key={day}
                onClick={() => handleDateClick(day)}
                className={`
                  group
                  aspect-square
                  flex
                  flex-col
                  items-center
                  justify-center
                  rounded-xl
                  cursor-pointer
                  transition
                  relative

                  ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                      : "hover:bg-blue-50 text-gray-700"
                  }

                  ${
                    isToday && !isSelected
                      ? "border border-blue-200"
                      : ""
                  }
                `}
              >
                <span
                  className={`
                    z-10
                    ${
                      isToday && !isSelected
                        ? "text-blue-600 font-bold"
                        : ""
                    }
                  `}
                >
                  {day}
                </span>

                {hasDiary && (
                  <div
                    className={`
                      w-1
                      h-1
                      rounded-full
                      mt-0.5
                      ${
                        isSelected
                          ? "bg-white"
                          : "bg-blue-400"
                      }
                    `}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 상세보기 */}
      {selectedDate && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-gray-900">
              {selectedDate} 기록
            </h4>

            <span className="text-xs text-gray-400">
              {selectedDiaries.length}개의 일기
            </span>
          </div>

          {selectedDiaries.length > 0 ? (
            <div className="space-y-3">
              {selectedDiaries.map((diary) => {
                const diaryId = diary.id;

                return (
                  <div
                    key={diaryId}
                    onClick={() =>
                      handleDiaryDetail(diaryId)
                    }
                    className="p-4 bg-gray-50 rounded-xl border border-transparent hover:border-blue-200 hover:bg-white hover:shadow-sm cursor-pointer transition-all group"
                  >
                    <p className="font-semibold text-gray-800 group-hover:text-blue-600 mb-1">
                      {diary.title}
                    </p>

                    <p className="text-sm text-gray-500 line-clamp-1">
                      {diary.content}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-100">
              <p className="text-gray-400 text-sm">
                작성된 기록이 없어요.
              </p>

              <button
                onClick={() =>
                  router.push(
                    `/diary/write?date=${selectedDate}`
                  )
                }
                className="mt-2 text-xs text-blue-500 font-bold hover:underline"
              >
                이 날짜에 작성하기
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
