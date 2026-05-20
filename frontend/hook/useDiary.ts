import { useDispatch } from "react-redux";
import clientAxios from "@/lib/clientAxios";
import { addDiaryEntry, setLoading } from "@/store/features/diary/diaryStore";
import { Diary } from "@/types/diary";

export const useDiary = () => {
  const dispatch = useDispatch();

  const saveDiary = async (title: string, content: string) => {
    dispatch(setLoading(true));

    try {
      const { data: savedEntry } = await clientAxios.post<Diary>("/diaries", {
        title,
        content,
      });
      dispatch(addDiaryEntry(savedEntry));
      return savedEntry;
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { saveDiary };
};
