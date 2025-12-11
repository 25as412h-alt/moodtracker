import { formatDateTime } from './datetime';

// JSONエクスポート
export const exportToJSON = (logs) => {
  const data = logs.map(log => ({
    id: log.id,
    timestamp: formatDateTime(log.timestamp),
    activity: log.activity?.name || '不明',
    score: log.score,
    memo: log.memo
  }));
  
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `mood_data_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
};

// CSVエクスポート
export const exportToCSV = (logs) => {
  // BOM付きUTF-8でExcel対応
  const BOM = '\uFEFF';
  
  const headers = ['ID', '日時', '行動', 'スコア', 'メモ'];
  const rows = logs.map(log => [
    log.id,
    formatDateTime(log.timestamp),
    log.activity?.name || '不明',
    log.score,
    log.memo || ''
  ]);
  
  let csv = BOM + headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.map(cell => {
      // カンマやダブルクォートを含む場合はエスケープ
      const cellStr = String(cell);
      if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
        return `"${cellStr.replace(/"/g, '""')}"`;
      }
      return cellStr;
    }).join(',') + '\n';
  });
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `mood_data_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  
  URL.revokeObjectURL(url);
};