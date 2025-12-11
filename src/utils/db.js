import Dexie from 'dexie';

// IndexedDBデータベースの初期化
export const db = new Dexie('MoodTrackerDB');

db.version(1).stores({
  logs: '++id, timestamp, activityId, score, memo',
  activities: '++id, name, color'
});

// 初期データの投入
export const initializeDB = async () => {
  const count = await db.activities.count();
  
  if (count === 0) {
    await db.activities.bulkAdd([
      { name: '仕事', color: '#EF4444' },
      { name: '勉強', color: '#3B82F6' },
      { name: '運動', color: '#10B981' },
      { name: '散歩', color: '#14B8A6' },
      { name: '読書', color: '#8B5CF6' },
      { name: 'SNS閲覧', color: '#F59E0B' },
      { name: '動画視聴', color: '#EC4899' },
      { name: 'ゲーム', color: '#6366F1' },
      { name: '食事', color: '#84CC16' },
      { name: '休憩', color: '#A3A3A3' },
      { name: '睡眠', color: '#6B7280' },
      { name: '人と会話', color: '#F97316' }
    ]);
  }
};

// ログ操作
export const addLog = async (log) => {
  return await db.logs.add({
    timestamp: log.timestamp,
    activityId: log.activityId,
    score: log.score,
    memo: log.memo || ''
  });
};

export const getAllLogs = async () => {
  const logs = await db.logs.orderBy('timestamp').reverse().toArray();
  const activities = await db.activities.toArray();
  
  return logs.map(log => ({
    ...log,
    activity: activities.find(a => a.id === log.activityId)
  }));
};

export const updateLog = async (id, updates) => {
  return await db.logs.update(id, updates);
};

export const deleteLog = async (id) => {
  return await db.logs.delete(id);
};

export const getLogsByDateRange = async (startDate, endDate) => {
  const logs = await db.logs
    .where('timestamp')
    .between(startDate.getTime(), endDate.getTime())
    .toArray();
  
  const activities = await db.activities.toArray();
  
  return logs.map(log => ({
    ...log,
    activity: activities.find(a => a.id === log.activityId)
  }));
};

// アクティビティ操作
export const getAllActivities = async () => {
  return await db.activities.toArray();
};

export const addActivity = async (name, color = '#3B82F6') => {
  return await db.activities.add({ name, color });
};

export const deleteActivity = async (id) => {
  // アクティビティを削除する前に、関連するログも削除
  await db.logs.where('activityId').equals(id).delete();
  return await db.activities.delete(id);
};

// 統計データ
export const getActivityStats = async (startDate, endDate) => {
  const logs = await getLogsByDateRange(startDate, endDate);
  const activities = await getAllActivities();
  
  const stats = activities.map(activity => {
    const activityLogs = logs.filter(log => log.activityId === activity.id);
    const scores = activityLogs.map(log => log.score);
    
    if (scores.length === 0) {
      return {
        activity: activity.name,
        color: activity.color,
        avgScore: 0,
        count: 0
      };
    }
    
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    
    return {
      activity: activity.name,
      color: activity.color,
      avgScore: Math.round(avgScore * 10) / 10,
      count: scores.length
    };
  });
  
  return stats.filter(s => s.count > 0).sort((a, b) => b.avgScore - a.avgScore);
};