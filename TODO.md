# lcharity 專案任務板

## 進行中 (In Progress)
- [ ] 串接 Supabase 後端 API (將表單資料寫入資料庫) `[Assignee: Claude]`
  - 技術路徑: 建立 Next.js Server Action 處理捐款表單的送出。
  - 邏輯: 
    1. 接收表單驗證過後的資料。
    2. 檢查 `donors` 表是否已有該捐贈者 (可用 email 或 phone 判斷，若有身份登入則用 auth_id)，若無則新增，若有則更新/取得 id。
    3. 新增一筆記錄至 `donations` 表，狀態設為 `PENDING`。
    4. 回傳 `donations.id` 供下一步金流串接使用。

## 待辦事項 (To Do)
- [ ] 金流服務串接準備 `[Assignee: Gemini-Pro]`
  - 分析金流串接所需欄位與回呼 (Webhook) 設計。
- [ ] 物資需求看板實作 `[Assignee: Gemini-Pro]`
  - 實作物資需求列表與捐贈物資的表單頁面。

## 已完成 (Done)
- [x] 建立專案任務板與追蹤 (TODO.md, CHANGELOG.md) `[Done]`
- [x] 實作前端捐款表單與資料庫架構 `[Done]`
