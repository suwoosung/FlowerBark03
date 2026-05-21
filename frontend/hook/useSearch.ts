import { useState } from "react";
import clientAxios from "@/lib/clientAxios";
import { SearchResult } from "@/types/search";

export function useSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async (keyword: string) => {
    if (!keyword.trim()) return;

    setLoading(true);
    setError("");

    try {
      const { data } = await clientAxios.get<SearchResult[]>("/search", {
        params: { keyword },
      });
      setResults(data);
    } catch (err) {
      setError("검색 중 오류가 발생했습니다.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
}