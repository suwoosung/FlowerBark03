const BASE_URL = "/api/auth";

export async function login(data: { username: string; password: string }) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    credentials: "include",  // ✅ 쿠키 포함
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (res.status === 404) throw new Error("존재하지 않는 아이디입니다.");
  if (res.status === 401) throw new Error("아이디 또는 비밀번호가 일치하지 않습니다.");
  if (!res.ok) throw new Error("로그인 실패");

  return res.json();  // { accessToken, refreshToken, user: { id, userId, name, roleId, ... } }
}

export async function signup(data: any) {
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("회원가입 실패");
  return res.json();
}

export async function logout() {
  return fetch(`${BASE_URL}/logout`, { method: "POST" });
}