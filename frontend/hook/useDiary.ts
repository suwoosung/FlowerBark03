<<<<<<< HEAD
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addDiaryEntry, setLoading } from '@/features/diary/diaryStore';

export const useDiary = () => {
  const dispatch = useDispatch();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
=======
import { useDispatch } from 'react-redux';
import { addDiaryEntry, setLoading } from '@/store/features/diary/diaryStore';
import clientAxios from '@/lib/clientAxios';

export const useDiary = () => {
  const dispatch = useDispatch();
>>>>>>> origin/hmh

  const saveDiary = async (content: string) => {
    dispatch(setLoading(true));
    try {
<<<<<<< HEAD
      const response = await fetch(`${API_URL}/api/v1/diaries`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ content }),
      });
      const savedEntry = await response.json();
=======
      const { data: savedEntry } = await clientAxios.post('/diaries', { content });
>>>>>>> origin/hmh
      dispatch(addDiaryEntry(savedEntry));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { saveDiary };
<<<<<<< HEAD
};
=======
};
>>>>>>> origin/hmh
