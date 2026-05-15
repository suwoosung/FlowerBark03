import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { updateProfile } from "@/store/features/user/userInfoStore";

export const useUserInfoActions = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user);

  const changeNickname = async (newNickname: string) => {
    try {
      dispatch(updateProfile({ nickname: newNickname }));
    } catch (error) {
      console.error("Failed to update nickname", error);
    }
  };

  return { userInfo, changeNickname };
};
