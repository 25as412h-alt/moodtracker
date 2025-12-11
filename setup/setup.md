# プロジェクト作成
npx create-react-app mood-tracker
cd mood-tracker

# 必要なライブラリをインストール
npm install recharts zustand date-fns dexie

# Tailwind CSSのセットアップ
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**実行したら「完了しました」と教えてください。次のステップに進みます。**

---

### **ステップ2: ファイル生成（私が作成します）**

プロジェクト作成が完了したら、以下のファイルを順番に生成します：

1. ✅ Tailwind CSS設定
2. ✅ IndexedDB設定
3. ✅ Zustandストア
4. ✅ ユーティリティ関数
5. ✅ UIコンポーネント
6. ✅ メインアプリ

---

## 📦 **生成するファイル一覧**
```
mood-tracker/
├── tailwind.config.js       ← 修正
├── src/
│   ├── index.css            ← 修正
│   ├── utils/
│   │   ├── db.js            ← 新規：データベース
│   │   ├── export.js        ← 新規：CSV/JSON出力
│   │   └── datetime.js      ← 新規：日時処理
│   ├── store/
│   │   └── useStore.js      ← 新規：状態管理
│   ├── components/
│   │   ├── RecordForm.jsx   ← 新規：入力フォーム
│   │   ├── LineChart.jsx    ← 新規：折れ線グラフ
│   │   ├── BarChart.jsx     ← 新規：棒グラフ
│   │   └── RecordList.jsx   ← 新規：記録一覧
│   ├── App.jsx              ← 修正：メインアプリ
│   └── index.js             ← そのまま