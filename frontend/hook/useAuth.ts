import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState, AppDispatch } from "@/store/store";
import { setCredentials, logOut } from "@/store/features/auth/authStore";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { token, isLoggedIn, user } = useSelector(
    (state: RootState) => state.auth
  );

  const login = async (email: string, password: string) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "로그인에 실패했습니다.");
    }

    // Redux store에 accessToken과 user 저장
    dispatch(setCredentials({ token: data.accessToken, user: data.user }));
    return data;
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    dispatch(logOut());
    router.push("/login");
  };

  const refreshAccessToken = async (): Promise<string | null> => {
    const response = await fetch("/api/auth/refresh", { method: "POST" });

    if (!response.ok) {
      dispatch(logOut());
      router.push("/login");
      return null;
    }

    const data = await response.json();
    dispatch(setCredentials({ token: data.accessToken, user }));
    return data.accessToken;
  };

  return { token, isLoggedIn, user, login, logout, refreshAccessToken };
};