"use client"; 

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-4 flex flex-col items-center justify-center min-h-[400px]">
      <h2 className="text-xl font-bold mb-4">문제가 발생했습니다!</h2>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        onClick={() => reset()} // reset 함수를 호출하여 해당 세그먼트를 다시 렌더링 시도
      >
        다시 시도
      </button>
    </div>
  );
}
