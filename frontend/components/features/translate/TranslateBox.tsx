"use client";

import { useState } from "react";
<<<<<<< HEAD
=======
import clientAxios from "@/lib/clientAxios";
>>>>>>> origin/hmh
import LanguageSelector from "./LanguageSelector";

export default function TranslateBox() {
  const [sourceLang, setSourceLang] = useState("KR");
  const [targetLang, setTargetLang] = useState("JP");

  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const translate = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setError("");

    try {
<<<<<<< HEAD
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/gpt-translate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: inputText,
            sourceLang,
            targetLang,
          }),
        }
      );

      if (!res.ok) throw new Error("번역 실패");

      const data = await res.json();
=======
      const { data } = await clientAxios.post("/gpt-translate", {
        text: inputText,
        sourceLang,
        targetLang,
      });
>>>>>>> origin/hmh

      setOutputText(data.translatedText ?? "");
    } catch (err) {
      console.error(err);
      setError("번역 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    const newSource = targetLang;
    const newTarget = sourceLang;

    setSourceLang(newSource);
    setTargetLang(newTarget);

    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    setError("");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-6">

      {/* 언어 선택 */}
      <div className="flex items-end gap-3">

        <div className="flex-1">
          <LanguageSelector
            label="원본 언어"
            value={sourceLang}
            onChange={setSourceLang}
          />
        </div>

        <button
          onClick={handleSwap}
          className="w-10 h-10 rounded-xl border flex items-center justify-center text-gray-400 hover:bg-gray-50 transition"
        >
          ⇄
        </button>

        <div className="flex-1">
          <LanguageSelector
            label="번역 언어"
            value={targetLang}
            onChange={setTargetLang}
          />
        </div>

      </div>

      {/* 입력/출력 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* 입력 */}
        <div className="flex flex-col gap-1">

          <div className="flex justify-between">
            <label className="text-xs text-gray-400">
              원본 텍스트
            </label>

            {inputText && (
              <button
                onClick={handleClear}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                지우기
              </button>
            )}
          </div>

          <textarea
            value={inputText}
            onChange={(e) =>
              setInputText(e.target.value)
            }
            rows={10}
            className="w-full px-4 py-3 rounded-xl border text-sm"
            placeholder="텍스트 입력"
          />

          <button
            onClick={translate}
            disabled={loading || !inputText.trim()}
            className="mt-2 px-4 py-1.5 bg-blue-500 text-white rounded-lg text-xs"
          >
            {loading ? "번역 중..." : "번역하기"}
          </button>

        </div>

        {/* 출력 */}
        <div className="flex flex-col gap-1">

          <div className="flex justify-between">
            <label className="text-xs text-gray-400">
              번역 결과
            </label>

            {outputText && (
              <button
                onClick={handleCopy}
                className="text-xs text-blue-400"
              >
                복사
              </button>
            )}
          </div>

          <div className="w-full h-[244px] px-4 py-3 rounded-xl border bg-gray-50 text-sm whitespace-pre-wrap overflow-y-auto">
            {error ? (
              <span className="text-red-400">
                {error}
              </span>
            ) : outputText ? (
              outputText
            ) : (
              <span className="text-gray-300">
                번역 결과 표시
              </span>
            )}
          </div>

        </div>

      </div>

    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
