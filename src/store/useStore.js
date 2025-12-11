import { create } from 'zustand';
import { 
  getAllLogs, 
  addLog, 
  deleteLog, 
  getAllActivities,
  getLogsByDateRange,
  getActivityStats
} from '../utils/db';
import { getDateRange } from '../utils/datetime';

export const useStore = create((set, get) => ({
  // 状態
  logs: [],
  activities: [],
  selectedPeriod: '7days',
  isDarkMode: false,
  isLoading: false,
  
  // 初期化
  initialize: async () => {
    set({ isLoading: true });
    try {
      const [logs, activities] = await Promise.all([
        getAllLogs(),
        getAllActivities()
      ]);
      set({ logs, activities, isLoading: false });
    } catch (error) {
      console.error('初期化エラー:', error);
      set({ isLoading: false });
    }
  },
  
  // ログ追加
  addLog: async (logData) => {
    try {
      await addLog(logData);
      const logs = await getAllLogs();
      set({ logs });
    } catch (error) {
      console.error('ログ追加エラー:', error);
      throw error;
    }
  },
  
  // ログ削除
  deleteLog: async (id) => {
    try {
      await deleteLog(id);
      const logs = await getAllLogs();
      set({ logs });
    } catch (error) {
      console.error('ログ削除エラー:', error);
      throw error;
    }
  },
  
  // 期間変更
  setPeriod: (period) => {
    set({ selectedPeriod: period });
  },
  
  // フィルタされたログを取得
  getFilteredLogs: () => {
    const { logs, selectedPeriod } = get();
    const { startDate, endDate } = getDateRange(selectedPeriod);
    
    return logs.filter(log => {
      const logDate = new Date(log.timestamp);
      return logDate >= startDate && logDate <= endDate;
    });
  },
  
  // 統計データを取得
  getStats: async () => {
    const { selectedPeriod } = get();
    const { startDate, endDate } = getDateRange(selectedPeriod);
    return await getActivityStats(startDate, endDate);
  },
  
  // ダークモード切り替え
  toggleDarkMode: () => {
    set((state) => {
      const newMode = !state.isDarkMode;
      if (newMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { isDarkMode: newMode };
    });
  }
}));