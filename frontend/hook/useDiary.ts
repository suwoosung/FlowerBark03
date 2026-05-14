import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addDiaryEntry, setLoading } from '@/features/diary/diaryStore';

export const useDiary = () => {
  const dispatch = useDispatch();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const saveDiary = async (content: string) => {
    dispatch(setLoading(true));
    try {
      const response = await fetch(`${API_URL}/api/v1/diaries`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ content }),
      });
      const savedEntry = await response.json();
      dispatch(addDiaryEntry(savedEntry));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { saveDiary };
};