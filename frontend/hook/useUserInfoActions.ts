import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { updateNickname } from '@/features/user/userInfoStore';

export const useUserInfoActions = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user);

  const changeNickname = async (newNickname: string) => {
    try {
      // API 호출 로직 (예: patch /api/user/nickname)
      dispatch(updateNickname(newNickname));
    } catch (error) {
      console.error("Failed to update nickname");
    }
  };

  return { userInfo, changeNickname };
};