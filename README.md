# lcharity — 數位公益媒合平台

台灣非營利組織的全方位數位捐獻平台，支援資金捐款、物資媒合與收據管理。

> **開發狀態**：目前使用 Next.js 14 + Supabase 架構，規劃遷移至 **Laravel 12 API + Vue 3 SPA**（見 [MIGRATION.md](./MIGRATION.md)）。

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

## 技術架構（現況）

```
Next.js 14 (App Router)
├── 前台  /campaigns /donate /materials /profile
├── 後台  /admin
├── API   /api/auth/[...nextauth]  /api/auth/register
└── 中介層 middleware.ts (路由保護)

資料庫：PostgreSQL (Supabase hosted / 本地 Docker:5434)
ORM：Prisma (NextAuth User model)
驗證：NextAuth v4 — CredentialsProvider + JWT strategy
UI：Tailwind CSS v4 + Shadcn UI (Radix UI)
```

### 資料表關係

```
campaigns ─┬─< donations >─ donors
           └─< material_requests >─< material_donations >─ donors
donations ──< receipts
```

---

## 本地開發

### 前置需求
- Node.js 20+
- Docker（啟動本地 PostgreSQL）

### 步驟

```bash
# 1. Clone
git clone https://github.com/aaa913121/lcharity.git
cd lcharity

# 2. 安裝依賴
npm install

# 3. 環境變數
cp .env.example .env.local
# 填入以下欄位（見下方說明）

# 4. 啟動資料庫
docker compose up -d

# 5. Prisma 遷移（NextAuth User 表）
npx prisma migrate dev

# 6. 啟動開發伺服器
npm run dev
```

### 環境變數 (`.env.local`)

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_here   # openssl rand -base64 32

# Supabase（業務資料表）
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# PostgreSQL（本地 Prisma / NextAuth）
DATABASE_URL=postgresql://myuser:mypassword@localhost:5434/lcharity_db

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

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
