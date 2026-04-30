# 遷移計畫：Next.js → Laravel 12 API + Vue 3 SPA

## 目標架構

```
┌─────────────────────┐     REST API      ┌──────────────────────┐
│   Vue 3 SPA         │◄─────────────────►│  Laravel 12 API      │
│                     │  (Sanctum Cookie)  │                      │
│  Vue Router 4       │                   │  Eloquent ORM        │
│  Pinia              │                   │  Laravel Sanctum     │
│  shadcn-vue         │                   │  Laravel Queue       │
│  Vite + TypeScript  │                   │  Laravel Policies    │
└─────────────────────┘                   └──────────┬───────────┘
                                                     │
                                          ┌──────────▼───────────┐
                                          │  PostgreSQL           │
                                          │  (同一份 DB schema)   │
                                          └──────────────────────┘
```

---

## 技術棧對應

| 現況（Next.js）         | 目標（Laravel + Vue）          |
|------------------------|-------------------------------|
| Next.js App Router     | Vue Router 4                  |
| NextAuth v4 (JWT)      | Laravel Sanctum (SPA Cookie)  |
| Prisma                 | Eloquent ORM + Migrations     |
| Supabase RLS           | Laravel Gate / Policy         |
| Next.js API Routes     | Laravel Controllers + Routes  |
| Server Actions         | Laravel Form Requests         |
| React Hook Form + Zod  | VeeValidate + Zod / Yup       |
| Shadcn UI              | shadcn-vue / PrimeVue         |
| Tailwind CSS v4        | Tailwind CSS v4               |
| Next.js Middleware     | Laravel Middleware            |
| Next.js Image          | Vue / HTML img + CDN          |

---

## 新專案結構規劃

### Laravel API (`lcharity-api/`)

```
lcharity-api/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Auth/           # 登入、註冊、登出
│   │   │   ├── CampaignController.php
│   │   │   ├── DonationController.php
│   │   │   ├── MaterialController.php
│   │   │   ├── DonorController.php
│   │   │   ├── ReceiptController.php
│   │   │   └── Webhook/
│   │   │       └── PaymentWebhookController.php
│   │   ├── Requests/           # Form Request 驗證
│   │   └── Resources/          # API Resource 序列化
│   ├── Models/
│   │   ├── User.php
│   │   ├── Campaign.php
│   │   ├── Donor.php
│   │   ├── Donation.php
│   │   ├── Receipt.php
│   │   ├── MaterialRequest.php
│   │   └── MaterialDonation.php
│   ├── Policies/               # 對應 Supabase RLS
│   ├── Services/
│   │   └── Payment/            # 金流抽象介面（直接移植）
│   └── Jobs/                   # Queue Jobs（金流回呼、收據產生）
├── database/
│   ├── migrations/             # 對應現有 SQL schema
│   └── seeders/
└── routes/
    ├── api.php                 # API 路由
    └── web.php                 # SPA entry + Sanctum CSRF
```

### Vue 3 SPA (`lcharity-web/`)

```
lcharity-web/
├── src/
│   ├── pages/
│   │   ├── index.vue           # 首頁
│   │   ├── campaigns/          # 活動列表 + 詳情
│   │   ├── donate.vue          # 捐款表單
│   │   ├── materials.vue       # 物資看板
│   │   ├── login.vue           # 登入 / 註冊
│   │   ├── profile.vue         # 會員中心
│   │   └── admin/              # 後台
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   ├── donation/           # DonationForm, WishList
│   │   ├── materials/          # MaterialRequestList
│   │   └── ui/                 # shadcn-vue 元件
│   ├── stores/                 # Pinia
│   │   ├── auth.ts
│   │   ├── campaigns.ts
│   │   └── donations.ts
│   ├── composables/            # useApi, useAuth, usePagination
│   ├── router/                 # Vue Router 4（含路由守衛）
│   └── lib/
│       └── axios.ts            # Axios instance（附帶 Sanctum CSRF）
└── vite.config.ts
```

---

## API 路由設計

### 公開路由

```
GET  /api/campaigns              # 活動列表
GET  /api/campaigns/{id}         # 活動詳情
GET  /api/material-requests      # 物資需求看板
POST /api/webhooks/payment       # 金流 Webhook 回呼
```

### 需要登入

```
POST /api/auth/register          # 註冊
POST /api/auth/login             # 登入（Sanctum Cookie）
POST /api/auth/logout            # 登出
GET  /api/auth/user              # 取得目前使用者

GET  /api/profile                # 會員資料
PUT  /api/profile                # 更新資料

GET  /api/donations              # 我的捐款記錄
POST /api/donations              # 建立捐款

GET  /api/material-donations     # 我的物資捐贈
POST /api/material-donations     # 登記物資捐贈意願

GET  /api/receipts/{id}          # 下載收據 PDF
```

### 後台管理（Admin）

```
GET    /api/admin/donations      # 所有捐款
PATCH  /api/admin/donations/{id} # 更新捐款狀態

GET    /api/admin/material-donations
PATCH  /api/admin/material-donations/{id}

GET    /api/admin/receipts
POST   /api/admin/receipts/{id}/upload-tax
```

---

## Eloquent Model 與 RLS 對應

| Supabase RLS Policy                          | Laravel Policy                              |
|----------------------------------------------|---------------------------------------------|
| `campaigns: SELECT WHERE is_active = true`   | 公開，無需 Policy                           |
| `donors: SELECT WHERE auth_id = auth.uid()`  | `DonorPolicy::view($user, $donor)`          |
| `donations: SELECT WHERE donor_id = ...`     | `DonationPolicy::view($user, $donation)`    |
| `material_donations: SELECT WHERE donor_id`  | `MaterialDonationPolicy::view($user, $md)`  |

---

## 資料庫 Migration 策略

現有 Supabase SQL schema 可直接轉換為 Laravel Migration：

```php
// database/migrations/xxxx_create_campaigns_table.php
Schema::create('campaigns', function (Blueprint $table) {
    $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
    $table->string('title');
    $table->text('description')->nullable();
    $table->decimal('target_amount', 12, 2)->nullable();
    $table->decimal('current_amount', 12, 2)->default(0);
    $table->date('start_date')->nullable();
    $table->date('end_date')->nullable();
    $table->boolean('is_active')->default(true);
    $table->string('receipt_prefix', 50)->nullable();
    $table->timestampsTz();
});
```

**DB Trigger**（`update_campaign_amount`）可保留在 PostgreSQL，或改用 Laravel Observer：

```php
// app/Observers/DonationObserver.php
public function updated(Donation $donation): void
{
    if ($donation->wasChanged('status')) {
        if ($donation->status === 'SUCCESS') {
            $donation->campaign->increment('current_amount', $donation->amount);
        } elseif ($donation->status === 'REFUNDED' && $donation->getOriginal('status') === 'SUCCESS') {
            $donation->campaign->decrement('current_amount', $donation->amount);
        }
    }
}
```

---

## 驗證遷移：NextAuth → Sanctum

### 現況（NextAuth JWT）
```
POST /api/auth/signin → JWT cookie → middleware 驗證 token
```

### 目標（Sanctum SPA）
```
GET  /sanctum/csrf-cookie  → 取得 CSRF token
POST /login                → Session cookie
GET  /api/auth/user        → 取得當前用戶（驗證是否登入）
```

Vue 端的 Axios 設定：
```typescript
// src/lib/axios.ts
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,       // 攜帶 Session Cookie
  withXSRFToken: true,         // 自動附帶 CSRF Token
})

export default api
```

---

## 遷移步驟

### Phase 1：建立 Laravel API 骨架（1 週）
- [ ] `laravel new lcharity-api`，設定 PostgreSQL 連線
- [ ] 安裝 Sanctum，設定 CORS（允許 Vue SPA origin）
- [ ] 撰寫 DB Migrations（對應現有 SQL schema）
- [ ] 建立所有 Eloquent Models 與關聯
- [ ] 實作 Auth 路由（register / login / logout / user）

### Phase 2：核心業務 API（1-2 週）
- [ ] Campaign CRUD + 搜尋
- [ ] Donation 建立（整合金流）
- [ ] Material Request / Donation CRUD
- [ ] Receipt 查詢與下載
- [ ] Webhook Handler（金流回呼 + Queue）

### Phase 3：Vue 3 SPA 骨架（1 週）
- [ ] `npm create vue@latest lcharity-web`（TypeScript + Router + Pinia）
- [ ] 安裝 Tailwind CSS v4 + shadcn-vue
- [ ] 設定 Axios + Sanctum CSRF
- [ ] 建立 Pinia auth store + 路由守衛

### Phase 4：前端頁面移植（2 週）
- [ ] 首頁（現有 Next.js page.tsx → index.vue）
- [ ] 活動列表與詳情頁
- [ ] 捐款表單（DonationForm 邏輯移植）
- [ ] 物資需求看板（WishList / MaterialRequestList）
- [ ] 登入 / 註冊頁
- [ ] 會員中心
- [ ] 後台管理介面

### Phase 5：整合測試與部署（1 週）
- [ ] PHPUnit Feature Tests（Laravel API）
- [ ] Vitest + Vue Test Utils（Vue 元件）
- [ ] 設定 Laravel Forge 或 Docker 部署
- [ ] 設定 CI/CD（GitHub Actions）

---

## 注意事項

1. **Donors vs Users**：現有 schema 有獨立的 `donors` 表（含身份別、稅籍），與 auth `User` 是 1:1 關係。遷移時要決定是否合併或保持分離。

2. **UUID**：所有業務表使用 UUID primary key。Laravel 需在 Model 加上 `use HasUuids`。

3. **金流 Webhook**：需確保 `/api/webhooks/payment` 豁免 CSRF 驗證（加入 `VerifyCsrfToken::$except`）。

4. **CORS**：開發環境 Laravel (`localhost:8000`) + Vue (`localhost:5173`) 需正確設定 `config/cors.php`，包含 `supports_credentials: true`。

5. **LINE Bot 整合**：LINE Webhook 也需豁免 CSRF，並用 Queue 處理避免超時。
