const BASE_URL = "/api/auth";

export async function login(data: { username: string; password: string }) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("로그인 실패");
  return res.json();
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