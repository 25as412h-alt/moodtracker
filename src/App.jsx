import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { initializeDB } from './utils/db';
import RecordForm from './components/RecordForm';
import LineChart from './components/LineChart';
import BarChart from './components/BarChart';
import RecordList from './components/RecordList';

function App() {
  const { initialize, isLoading, selectedPeriod, setPeriod, isDarkMode, toggleDarkMode } = useStore();
  
  useEffect(() => {
    const init = async () => {
      await initializeDB();
      await initialize();
    };
    init();
  }, [initialize]);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">読み込み中...</div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* ヘッダー */}
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              🌈 気分トラッカー
            </h1>
            
            <div className="flex items-center gap-4">
              {/* 期間選択 */}
              <select
                value={selectedPeriod}
                onChange={(e) => setPeriod(e.target.value)}
                className="input-field w-auto"
              >
                <option value="today">今日</option>
                <option value="7days">直近7日</option>
                <option value="30days">直近30日</option>
                <option value="all">全期間</option>
              </select>
              
              {/* ダークモード切替 */}
              <button
                onClick={toggleDarkMode}
                className="btn-secondary"
              >
                {isDarkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            日々の気分を記録して、自分を知ろう
          </p>
        </header>
        
        {/* メインコンテンツ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左カラム：入力フォーム */}
          <div className="lg:col-span-1">
            <RecordForm />
          </div>
          
          {/* 右カラム：グラフと一覧 */}
          <div className="lg:col-span-2 space-y-6">
            <LineChart />
            <BarChart />
            <RecordList />
          </div>
        </div>
        
        {/* フッター */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>💡 データはブラウザに保存されます。定期的にエクスポートしてバックアップしましょう。</p>
        </footer>
      </div>
    </div>
  );
}

export default App;