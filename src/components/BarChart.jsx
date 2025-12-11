import React, { useState, useEffect } from 'react';
import { BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useStore } from '../store/useStore';

export default function BarChart() {
  const { getStats } = useStore();
  const [stats, setStats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    loadStats();
  }, []);
  
  const loadStats = async () => {
    setIsLoading(true);
    try {
      const data = await getStats();
      setStats(data);
    } catch (error) {
      console.error('統計データ取得エラー:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // 期間変更時に再読み込み
  const { selectedPeriod } = useStore();
  useEffect(() => {
    loadStats();
  }, [selectedPeriod]);
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium">{data.activity}</p>
          <p className="text-sm text-primary-600">平均スコア: {data.avgScore}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">実施回数: {data.count}回</p>
        </div>
      );
    }
    return null;
  };
  
  if (isLoading) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">📊 行動別平均スコア</h2>
        <div className="text-center py-12 text-gray-500">
          読み込み中...
        </div>
      </div>
    );
  }
  
  if (stats.length === 0) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">📊 行動別平均スコア</h2>
        <div className="text-center py-12 text-gray-500">
          データがありません。記録を追加してください。
        </div>
      </div>
    );
  }
  
  // TOP3を表示
  const top3 = stats.slice(0, 3);
  
  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">📊 行動別平均スコア</h2>
      
      {/* TOP3表示 */}
      <div className="mb-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
        <h3 className="font-semibold text-primary-800 dark:text-primary-300 mb-2">
          🏆 気分を上げる行動 TOP3
        </h3>
        <div className="space-y-2">
          {top3.map((stat, idx) => (
            <div key={stat.activity} className="flex items-center justify-between">
              <span className="text-lg">
                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'} {stat.activity}
              </span>
              <span className="font-bold text-primary-600">
                {stat.avgScore} <span className="text-sm text-gray-500">({stat.count}回)</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* 棒グラフ */}
      <ResponsiveContainer width="100%" height={300}>
        <RechartsBar data={stats}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="activity"
            angle={-45}
            textAnchor="end"
            height={100}
            stroke="#6b7280"
          />
          <YAxis 
            domain={[0, 10]}
            stroke="#6b7280"
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="avgScore" radius={[8, 8, 0, 0]}>
            {stats.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </RechartsBar>
      </ResponsiveContainer>
      
      {/* 統計情報 */}
      <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        <p>表示中の行動数: {stats.length}件</p>
        <p>総記録数: {stats.reduce((sum, s) => sum + s.count, 0)}件</p>
      </div>
    </div>
  );
}