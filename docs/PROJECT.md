# lcharity 數位捐獻平台 - 系統架構與技術文件

本文件描述 `lcharity` 平台的整體架構、使用技術、各端應用場景與部署流程。

## 1. 系統架構概覽 (System Architecture)

本專案採用全端架構 (Full-stack Framework)，以 **Next.js (App Router)** 為核心，後端資料儲存則使用 **Supabase (PostgreSQL)**。

系統主要分為三個互動端點：
1. **前台 (Frontend)**：提供一般民眾進行資金捐款與物資捐贈的 Web 介面。
2. **後台 (Backend/Admin)**：透過 Supabase Dashboard 或後續建置的 Admin 介面，供管理員檢視訂單、核銷物資與產出報表。
3. **Linebot (規劃中/整合端)**：提供官方 LINE 帳號互動服務，讓民眾能直接在 LINE 查詢物資需求、發起捐款與接收電子收據。

---

## 2. 各端使用方式與功能

### 前台 (Frontend - 民眾端)
- **訪問方式**：透過瀏覽器開啟 `https://your-domain.com` (開發環境為 `http://localhost:3000`)。
- **核心功能**：
  - **資金捐款 (`/`)**：填寫捐款金額、選擇身份別與付款方式 (支援單筆與定期定額)，並導向金流服務。
  - **物資需求看板 (`/materials`)**：檢視目前急缺物資，點擊「我要捐贈」填寫捐贈數量與聯絡資訊。
- **技術實作**：使用 React Hook Form + Zod 進行表單狀態管理與嚴格驗證。UI 採用 Shadcn UI + Tailwind CSS。

### 後台 (Backend - 管理端)
- **訪問方式**：初期使用 Supabase Dashboard 進行資料管理，後續可擴充專屬 `/admin` 路由。
- **核心功能**：
  - **捐款管理**：檢視 `donations` 表格，確認金流狀態 (PENDING, SUCCESS, FAILED)。
  - **物資管理**：透過 `material_requests` 表格新增/下架物資需求；透過 `material_donations` 審核民眾捐贈意願與追蹤物流。
  - **收據管理**：處理 `receipts` 資料表與國稅局上傳作業。

### Linebot (整合端)
- **應用場景**：民眾加入官方帳號後，可透過 Rich Menu 或關鍵字觸發互動。
- **核心功能**：
  - 輸入「最新物資需求」，機器人呼叫 `/api/materials` 回傳急缺清單。
  - 輸入「我要捐款」，機器人發送 Flex Message，點擊後透過 LIFF 網頁或轉跳至捐款表單。
  - **交易通知**：當金流 Webhook 回呼確認捐款成功後，系統主動推播「感謝您的捐款」與收據連結至捐贈者的 LINE 帳號。
- **整合方式**：需串接 LINE Messaging API 與建置對應的 Webhook Endpoint (`/api/webhooks/linebot`)。

---

## 3. 使用到的技術 (Tech Stack)

### 前端技術 (Frontend)
- **Framework**: [Next.js 14+ (App Router)](https://nextjs.org/) (React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (Radix UI)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/)
- **Validation**: [Zod](https://zod.dev/)

### 後端與資料庫 (Backend & Database)
- **Backend API**: Next.js Route Handlers (`/api/*`) & Server Actions (`"use server"`)
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL)
- **ORM / Client**: `@supabase/supabase-js`

### 金流與整合 (Payments & Integrations)
- **金流架構**: Abstract Payment Service Pattern (通用金流介面)
- **支援金流**: ECPay (綠界), NewebPay (藍新), LINE Pay (開發中)

---

## 4. 程式部署流程 (Deployment Guide)

### 1. 本地開發環境 (Local Development)
1. 複製專案：`git clone <repository-url>`
2. 安裝依賴：`npm install`
3. 環境變數：複製 `.env.example` 為 `.env.local` 並填入以下資訊：
   ```env
   NEXT_PUBLIC_SUPABASE_URL=你的_Supabase_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=你的_Supabase_Anon_Key
   SUPABASE_SERVICE_ROLE_KEY=你的_Supabase_Service_Role_Key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```
4. 啟動伺服器：`npm run dev`

### 2. 資料庫遷移 (Database Migration)
確保在 Supabase 專案中執行 SQL 腳本以建立資料表：
- 執行檔案：`supabase/migrations/20260408000000_init.sql`

### 3. 生產環境部署 (Production Deployment - Vercel)
本專案最適合部署於 **Vercel** 平台：
1. 登入 Vercel 並連結您的 GitHub 儲存庫。
2. 匯入 `lcharity` 專案。
3. 在 **Environment Variables** 區塊中，填入 `.env.local` 的所有環境變數（請將 `NEXT_PUBLIC_APP_URL` 設為您的正式網域）。
4. 點擊 **Deploy**。Vercel 會自動偵測 Next.js 設定並進行 `npm run build`。
5. 部署完成後，即可透過 Vercel 提供的網域或自訂網域訪問平台。

### 4. Linebot 與金流 Webhook 部署注意事項
- **金流回呼 (Webhook)**：金流服務（如綠界）無法存取 `localhost`，本地測試金流需使用 `ngrok` 或 `localtunnel` 將 `http://localhost:3000` 暴露至外網，並更新 `NEXT_PUBLIC_APP_URL`。
- **Linebot Webhook**：同上，需要在 LINE Developers Console 設定 Webhook URL（必須為 HTTPS），指向部署後的 `/api/webhooks/linebot`。
