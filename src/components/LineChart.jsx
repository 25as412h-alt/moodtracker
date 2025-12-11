import React from 'react';
import { LineChart as RechartsLine, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '../store/useStore';
import { formatDateTime } from '../utils/datetime';

export default function LineChart() {
  const { getFilteredLogs } = useStore();
  const logs = getFilteredLogs();
  
  // グラフ用にデータ整形
  const chartData = logs
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(log => ({
      timestamp: log.timestamp,
      score: log.score,
      activity: log.activity?.name || '不明',
      memo: log.memo
    }));
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium">{formatDateTime(data.timestamp)}</p>
          <p className="text-sm text-primary-600">スコア: {data.score}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">行動: {data.activity}</p>
          {data.memo && (
            <p className="text-xs text-gray-500 mt-1">{data.memo}</p>
          )}
        </div>
      );
    }
    return null;
  };
  
  if (chartData.length === 0) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">📈 気分の推移</h2>
        <div className="text-center py-12 text-gray-500">
          データがありません。記録を追加してください。
        </div>
      </div>
    );
  }
  
  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">📈 気分の推移</h2>
      
      <ResponsiveContainer width="100%" height={300}>
        <RechartsLine data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="timestamp"
            tickFormatter={(timestamp) => {
              const date = new Date(timestamp);
              return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
            }}
            stroke="#6b7280"
          />
          <YAxis 
            domain={[0, 10]}
            stroke="#6b7280"
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="score" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </RechartsLine>
      </ResponsiveContainer>
      
      <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        <p>データ点数: {chartData.length}件</p>
        {chartData.length > 0 && (
          <>
            <p>平均スコア: {(chartData.reduce((sum, d) => sum + d.score, 0) / chartData.length).toFixed(1)}</p>
            <p>最高: {Math.max(...chartData.map(d => d.score))} / 最低: {Math.min(...chartData.map(d => d.score))}</p>
          </>
        )}
      </div>
    </div>
  );
}