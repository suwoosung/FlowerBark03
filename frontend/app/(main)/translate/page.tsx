import TranslateBox from "@/components/features/translate/TranslateBox";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function TranslatePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5]">

      <Header />

      {/* PAGE TITLE (번역 대상) */}
      <div className="bg-white border-b py-6 text-center">
        <h1
          className="text-2xl font-bold text-gray-800"
          data-translate
        >
          번역
        </h1>

        <p
          className="text-sm text-gray-400 mt-1"
          data-translate
        >
          홈 &gt; 번역
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto w-full py-8 px-4 flex-1">
        <TranslateBox />
      </div>

      <Footer />
    </div>
  );
}