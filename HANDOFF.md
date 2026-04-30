# Handoff — 2026-04-12

## 目標

修復兩個 auth 問題：
1. 點選「註冊」後沒有反應
2. 登入後頁面只是重整，沒有保留登入狀態（Header 仍顯示「登入/註冊」）

## 已完成

- [x] **診斷出根本原因**：`PrismaAdapter` 與 `CredentialsProvider` + JWT session 策略不相容，導致 JWT cookie 無法寫入
- [x] **移除 `PrismaAdapter`**（`src/app/api/auth/[...nextauth]/route.ts`）— 目前只有 CredentialsProvider，不需要 adapter
- [x] **修改註冊後的 signIn 呼叫**（`src/app/login/page.tsx`）— 從 `redirect: true` 改為 `redirect: false`，手動處理錯誤和 `router.push`
- [x] **補上 NextAuth 環境變數**（`.env.local`）— 新增 `NEXTAUTH_URL=http://localhost:3000` 和 `NEXTAUTH_SECRET`

## 進行中

- 尚未實際啟動 dev server 驗證修復是否生效
- 未確認 PostgreSQL (port 5434) 和 Prisma client 是否正常連線

## 成功策略

- 直接讀取 `[...nextauth]/route.ts` 就能看出 `PrismaAdapter` + `CredentialsProvider` 的經典陷阱
- NextAuth v4 使用 CredentialsProvider 時，**不要掛 database adapter**，直接用 JWT strategy 即可

## 失敗與教訓

- `PrismaAdapter` 是之前為了未來支援 OAuth (Google/LINE) 預先加上的，但在只有 CredentialsProvider 的階段會造成 session 建立失敗
- 註冊流程用 `redirect: true` 會讓錯誤被靜默吞掉（NextAuth 直接重導回 signIn page），應一律用 `redirect: false` 自行處理

## 下一步

1. **驗證修復**：啟動 dev server (`npm run dev`)，測試：
   - 註冊新帳號 → 應自動登入並跳轉到 `/profile`
   - 登出後重新登入 → Header 應顯示「會員中心」和「登出」
   - 重新整理頁面 → 登入狀態應保持
2. **若要加回 OAuth 登入**（Google/LINE）：需要重新加入 `PrismaAdapter`，但必須同時：
   - 在 providers 中加入 GoogleProvider / LineProvider
   - 確保 `session.strategy` 維持 `"jwt"`
   - 在 `signIn` callback 中處理 CredentialsProvider 不觸發 adapter 的問題（參考 NextAuth 官方文件的 workaround）
3. **生產環境前**：將 `NEXTAUTH_SECRET` 換成真正的隨機密鑰（`openssl rand -base64 32`）

[架構無需更新]
