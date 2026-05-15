import { useDispatch } from 'react-redux';
import { addDiaryEntry, setLoading } from '@/store/features/diary/diaryStore';
import clientAxios from '@/lib/clientAxios';

export const useDiary = () => {
  const dispatch = useDispatch();

  const saveDiary = async (content: string) => {
    dispatch(setLoading(true));
    try {
      const { data: savedEntry } = await clientAxios.post('/diaries', { content });
      dispatch(addDiaryEntry(savedEntry));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { saveDiary };
};
