// Next.js 서버 측에서 사용 (Spring Boot와 통신)
export const serverFetch = async (endpoint: string, options: RequestInit = {}) => {
  const SPRING_API_URL = process.env.NEXT_PUBLIC_API_URL;

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(`${SPRING_API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || '서버 통신 에러 발생');
  }

  return response.json();
};