import React from 'react';
import { useStore } from '../store/useStore';
import { formatDateTime } from '../utils/datetime';
import { exportToJSON, exportToCSV } from '../utils/export';

export default function RecordList() {
  const { getFilteredLogs, deleteLog } = useStore();
  const logs = getFilteredLogs();
  
  const handleDelete = async (id) => {
    if (window.confirm('この記録を削除しますか？')) {
      try {
        await deleteLog(id);
      } catch (error) {
        alert('削除に失敗しました: ' + error.message);
      }
    }
  };
  
  const handleExportJSON = () => {
    exportToJSON(logs);
  };
  
  const handleExportCSV = () => {
    exportToCSV(logs);
  };
  
  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">📋 記録一覧</h2>
        
        <div className="flex gap-2">
          <button
            onClick={handleExportJSON}
            className="btn-secondary text-sm"
            disabled={logs.length === 0}
          >
            📥 JSON
          </button>
          <button
            onClick={handleExportCSV}
            className="btn-secondary text-sm"
            disabled={logs.length === 0}
          >
            📥 CSV
          </button>
        </div>
      </div>
      
      {logs.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          記録がありません
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {logs.map(log => (
            <div
              key={log.id}
              className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: log.activity?.color || '#3B82F6' }}
                    />
                    <span className="font-medium">
                      {log.activity?.name || '不明'}
                    </span>
                    <span className="text-2xl font-bold text-primary-600">
                      {log.score}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {formatDateTime(log.timestamp)}
                  </p>
                  
                  {log.memo && (
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                      💭 {log.memo}
                    </p>
                  )}
                </div>
                
                <button
                  onClick={() => handleDelete(log.id)}
                  className="text-red-500 hover:text-red-700 text-sm ml-4"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {logs.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          表示中: {logs.length}件
        </div>
      )}
    </div>
  );
}