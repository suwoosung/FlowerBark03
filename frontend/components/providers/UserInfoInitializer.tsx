"use client";

import { useEffect, useState } from "react";

export default function UserInfoInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setInitialized(true);
  }, []);

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#4a4a4a] text-white">
        <div className="text-center">
          <div className="animate-pulse text-lg">로딩중...</div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
