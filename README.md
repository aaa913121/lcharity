# lcharity — 數位公益媒合平台

台灣非營利組織的全方位數位捐獻平台，支援資金捐款、物資媒合與收據管理。

> **開發狀態**：專案架構已遷移至 **Laravel 12 API + Vue 3 SPA**。原 Next.js + Supabase 架構已作為參考封存。

---

## 功能總覽

| 模組 | 功能 |
|------|------|
| **資金捐款** | 單筆 / 定期定額，支援信用卡、ATM、LINE Pay |
| **物資媒合** | 需求看板、捐贈意願登記、物流追蹤 |
| **收據管理** | 自動開立電子收據，符合《公益勸募條例》 |
| **會員系統** | Email/Password 登入、OAuth（規劃中） |
| **後台管理** | 捐款審核、物資核銷、報表產出 |
| **LINE 整合** | Linebot 查詢、捐款通知、LIFF（規劃中） |

---

## 技術架構

```
lcharity/
├── lcharity-api/      # Laravel 12 API Backend (Port 8000)
└── lcharity-web/      # Vue 3 SPA Frontend (Port 5173)

資料庫：PostgreSQL (本地 Docker:5434 或自建 5432)
ORM：Eloquent ORM
驗證：Laravel Sanctum (SPA Cookie 模式)
UI：Tailwind CSS v4 + shadcn-vue
```

### 資料表關係

```
campaigns ─┬─< donations >─ donors
           └─< material_requests >─< material_donations >─ donors
donations ──< receipts
```

---

## 本地開發 (Local Deployment)

### 前置需求
- PHP 8.2+ & Composer
- Node.js 20+ & npm
- PostgreSQL (Docker 或本機安裝)

### 1. 啟動資料庫
使用 Docker 啟動 PostgreSQL (Port 5434) 或是使用您本機的 PostgreSQL:
```bash
docker compose up -d
```

### 2. Laravel API 端設定
開啟新的終端機，執行以下指令設定後端 API：

```bash
# 進入 API 資料夾
cd lcharity-api

# 安裝 PHP 依賴
composer install

# 複製並設定環境變數
cp .env.example .env

# 設定資料庫與 CORS 連線 (編輯 .env)
# DB_CONNECTION=pgsql
# DB_HOST=127.0.0.1
# DB_PORT=5434   <-- 視您的 db port 而定 (Docker 預設 5434)
# DB_DATABASE=lcharity_db
# DB_USERNAME=myuser
# DB_PASSWORD=mypassword
# SESSION_DOMAIN=localhost
# SANCTUM_STATEFUL_DOMAINS=localhost:5173

# 產生金鑰
php artisan key:generate

# 執行資料庫遷移
php artisan migrate:fresh

# 啟動 API 伺服器 (預設會在 http://localhost:8000)
php artisan serve
```

### 3. Vue SPA 端設定
開啟另一個終端機，執行以下指令啟動前端：

```bash
# 進入前端資料夾
cd lcharity-web

# 安裝 Node 依賴
npm install

# 啟動開發伺服器 (預設會在 http://localhost:5173)
npm run dev
```

### 系統登入與註冊測試
前端伺服器啟動後，瀏覽器進入 `http://localhost:5173`。後端 API 路徑位於 `http://localhost:8000/api`。
系統已經內建 `/api/register` 與 `/api/login` 供帳戶註冊與 SPA 登入驗證使用。

---

## 資料庫 Schema

### Supabase（業務資料）
位置：`supabase/migrations/20260408000000_init.sql`

| 資料表 | 說明 |
|--------|------|
| `campaigns` | 募款活動（目標金額、期間、勸募文號） |
| `donors` | 捐贈者資料（身份別、LINE UID、稅籍） |
| `donations` | 捐款記錄（金額、金流狀態、交易序號） |
| `receipts` | 電子收據（收據號碼、財政部上傳狀態） |
| `material_requests` | 物資需求看板（急缺品項、目標數量） |
| `material_donations` | 物資捐贈意願（審核狀態、物流追蹤碼） |

### Prisma（NextAuth 使用者）
位置：`prisma/schema.prisma`

| 資料表 | 說明 |
|--------|------|
| `User` | 登入帳號（email、bcrypt 密碼） |
| `Account` | OAuth 帳號綁定（預留） |
| `Session` | 登入 Session（預留） |

---

## 專案結構

```
src/
├── app/
│   ├── page.tsx              # 首頁（成效統計、平台優勢）
│   ├── campaigns/            # 募款活動列表 + 詳情
│   ├── donate/               # 直接捐款表單
│   ├── materials/            # 物資需求看板
│   ├── login/                # 登入 / 註冊
│   ├── profile/              # 會員中心（受保護）
│   ├── admin/                # 後台管理（受保護）
│   └── api/
│       └── auth/
│           ├── [...nextauth]/ # NextAuth handler
│           └── register/      # 帳號註冊 API
├── components/
│   ├── layout/               # Header, Footer
│   ├── donation/             # DonationForm, WishList
│   ├── materials/            # MaterialRequestList
│   ├── admin/                # AdminSidebar
│   ├── providers.tsx         # SessionProvider wrapper
│   └── ui/                   # Shadcn UI 元件
├── lib/
│   ├── prisma.ts             # Prisma client singleton
│   ├── supabase.ts           # Supabase client
│   └── payment/              # 金流抽象介面
├── utils/supabase/           # SSR Supabase helpers
└── middleware.ts             # 路由保護 (/profile, /admin)
```

---

## 金流整合

採用抽象化 Payment Service Pattern，統一介面支援多種金流：

```
PaymentService (interface)
├── ECPayService      # 綠界科技
├── NewebPayService   # 藍新金流
└── LinePayService    # LINE Pay（開發中）
```

Webhook 回呼路由：`/api/webhooks/payment`（接收金流異步通知）

---

## 部署

### Vercel（推薦）
1. 連結 GitHub repo `aaa913121/lcharity`
2. 設定所有環境變數
3. Deploy — Vercel 自動偵測 Next.js

### Docker
```bash
docker compose up -d        # 僅啟動 PostgreSQL
npm run build && npm start  # 手動建置
```

---

## 相關文件

- [系統架構文件](./docs/PROJECT.md)
- [API 文件](./docs/API.md)
- [遷移計畫 Laravel + Vue](./MIGRATION.md)
- [交接文件](./HANDOFF.md)
