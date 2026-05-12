// 날짜 객체를 'YYYY-MM-DD' 형식으로 변환
export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 금액 등에 콤마 추가 (예: 1000 -> 1,000)
export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};