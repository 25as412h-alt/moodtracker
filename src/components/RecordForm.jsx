import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { toDateTimeLocalString } from '../utils/datetime';

export default function RecordForm() {
  const { activities, addLog } = useStore();
  
  const [formData, setFormData] = useState({
    timestamp: Date.now(),
    activityId: '',
    score: 5,
    memo: ''
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  useEffect(() => {
    if (activities.length > 0 && !formData.activityId) {
      setFormData(prev => ({ ...prev, activityId: activities[0].id }));
    }
  }, [activities, formData.activityId]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      await addLog({
        timestamp: formData.timestamp,
        activityId: parseInt(formData.activityId),
        score: parseInt(formData.score),
        memo: formData.memo
      });
      
      // 成功メッセージ表示
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      
      // フォームリセット（行動は維持）
      setFormData(prev => ({
        ...prev,
        timestamp: Date.now(),
        score: 5,
        memo: ''
      }));
    } catch (error) {
      alert('保存に失敗しました: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };
  
  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">📝 気分を記録</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 日時 */}
        <div>
          <label className="block text-sm font-medium mb-2">
            日時
          </label>
          <input
            type="datetime-local"
            value={toDateTimeLocalString(formData.timestamp)}
            onChange={(e) => setFormData({
              ...formData,
              timestamp: new Date(e.target.value).getTime()
            })}
            className="input-field"
            required
          />
        </div>
        
        {/* 行動 */}
        <div>
          <label className="block text-sm font-medium mb-2">
            行動
          </label>
          <select
            value={formData.activityId}
            onChange={(e) => setFormData({
              ...formData,
              activityId: e.target.value
            })}
            className="input-field"
            required
          >
            <option value="">選択してください</option>
            {activities.map(activity => (
              <option key={activity.id} value={activity.id}>
                {activity.name}
              </option>
            ))}
          </select>
        </div>
        
        {/* スコア */}
        <div>
          <label className="block text-sm font-medium mb-2">
            気分スコア: {formData.score}
          </label>
          <input
            type="range"
            min="0"
            max="10"
            value={formData.score}
            onChange={(e) => setFormData({
              ...formData,
              score: e.target.value
            })}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0 (最悪)</span>
            <span>5 (普通)</span>
            <span>10 (最高)</span>
          </div>
        </div>
        
        {/* メモ */}
        <div>
          <label className="block text-sm font-medium mb-2">
            メモ（任意）
          </label>
          <textarea
            value={formData.memo}
            onChange={(e) => setFormData({
              ...formData,
              memo: e.target.value
            })}
            className="input-field"
            rows="3"
            placeholder="気になったことを記録..."
          />
        </div>
        
        {/* 送信ボタン */}
        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary w-full"
        >
          {isSaving ? '保存中...' : '💾 記録する'}
        </button>
        
        {/* 成功メッセージ */}
        {showSuccess && (
          <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 px-4 py-3 rounded-lg">
            ✅ 記録しました！
          </div>
        )}
      </form>
    </div>
  );
}