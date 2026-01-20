// 날짜 유틸리티 함수들

// 오늘 날짜 (시작)
export const getToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

// 오늘 날짜 (끝)
export const getTodayEnd = () => {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return today;
};

// 이번 주 시작일 (월요일)
export const getWeekStart = () => {
  const today = new Date();
  const day = today.getDay();
  const diff = day === 0 ? -6 : 1 - day; // 일요일이면 -6, 아니면 1-day
  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
};

// 이번 주 종료일 (일요일)
export const getWeekEnd = () => {
  const weekStart = getWeekStart();
  const sunday = new Date(weekStart);
  sunday.setDate(weekStart.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);
  return sunday;
};

// 날짜가 오늘인지 확인
export const isToday = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = getToday();
  const todayEnd = getTodayEnd();
  return date >= today && date <= todayEnd;
};

// 날짜가 이번 주인지 확인
export const isThisWeek = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  const weekStart = getWeekStart();
  const weekEnd = getWeekEnd();
  return date >= weekStart && date <= weekEnd;
};

// 날짜가 미래인지 확인 (오늘 이후)
export const isFuture = (dateString) => {
  if (!dateString) return true; // 날짜가 없으면 "나중에"로 분류
  const date = new Date(dateString);
  const todayEnd = getTodayEnd();
  return date > todayEnd;
};

// 날짜 포맷팅 (YYYY-MM-DD)
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 날짜 표시 포맷 (YYYY년 MM월 DD일)
export const formatDateDisplay = (dateString) => {
  if (!dateString) return '날짜 없음';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}년 ${month}월 ${day}일`;
};

// 요일 가져오기
export const getDayOfWeek = (dateString) => {
  if (!dateString) return '';
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const date = new Date(dateString);
  return days[date.getDay()];
};

// 오늘 날짜 표시용
export const getTodayDisplay = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const dayOfWeek = getDayOfWeek(today.toISOString());
  return `${year}년 ${month}월 ${day}일 ${dayOfWeek}요일`;
};
