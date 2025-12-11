import { format, subDays, startOfDay, endOfDay } from 'date-fns';

// 日時フォーマット
export const formatDateTime = (timestamp) => {
  return format(new Date(timestamp), 'yyyy-MM-dd HH:mm');
};

export const formatDate = (timestamp) => {
  return format(new Date(timestamp), 'yyyy-MM-dd');
};

export const formatTime = (timestamp) => {
  return format(new Date(timestamp), 'HH:mm');
};

// 期間の取得
export const getDateRange = (period) => {
  const now = new Date();
  let startDate;
  
  switch (period) {
    case 'today':
      startDate = startOfDay(now);
      break;
    case '7days':
      startDate = subDays(now, 7);
      break;
    case '30days':
      startDate = subDays(now, 30);
      break;
    case 'all':
      startDate = new Date(2020, 0, 1);
      break;
    default:
      startDate = subDays(now, 7);
  }
  
  return { startDate, endDate: endOfDay(now) };
};

// datetime-local input用の値を生成
export const toDateTimeLocalString = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

// 時間帯の判定
export const getTimeOfDay = (timestamp) => {
  const hour = new Date(timestamp).getHours();
  
  if (hour >= 6 && hour < 12) return '朝';
  if (hour >= 12 && hour < 18) return '昼';
  if (hour >= 18 && hour < 24) return '夜';
  return '深夜';
};