import ChatBot from "@/components/features/counseling/ChatBot";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function CounselingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <Header />

      <div className="bg-white border-b py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800" data-realtime-translate>
          AI 상담
        </h1>
        <p className="text-sm text-gray-400 mt-1" data-realtime-translate>
          홈 &gt; AI 상담
        </p>
      </div>

      <div className="flex-1 flex items-start justify-center py-6 px-4">
        <div className="w-full max-w-2xl bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
          <ChatBot />
        </div>
      </div>

      <Footer />
    </div>
  );
}