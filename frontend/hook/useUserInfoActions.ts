<<<<<<< HEAD
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { updateNickname } from '@/features/user/userInfoStore';
=======
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { updateProfile } from "@/store/features/user/userInfoStore";
>>>>>>> origin/hmh

export const useUserInfoActions = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user);

  const changeNickname = async (newNickname: string) => {
    try {
<<<<<<< HEAD
      // API 호출 로직 (예: patch /api/user/nickname)
      dispatch(updateNickname(newNickname));
    } catch (error) {
      console.error("Failed to update nickname");
=======
      dispatch(updateProfile({ nickname: newNickname }));
    } catch (error) {
      console.error("Failed to update nickname", error);
>>>>>>> origin/hmh
    }
  };

  return { userInfo, changeNickname };
<<<<<<< HEAD
};
=======
};
>>>>>>> origin/hmh
