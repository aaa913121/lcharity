# lcharity API 文件 (API Documentation)

本文件描述系統提供的 RESTful API 端點，這些 API 可供前台應用程式、Linebot 或其他第三方服務進行呼叫與整合。

---

## Base URL
開發環境：`http://localhost:3000/api`
生產環境：`https://your-domain.com/api`

---

## 1. 捐款相關 API (Donations)

### `POST /api/donations`
建立一筆新的捐款訂單，並回傳金流初始化資料（若有）。

- **Request Body (JSON)**
  ```json
  {
    "amount": 1000,
    "identityType": "INDIVIDUAL",
    "name": "王大明",
    "taxId": "A123456789",
    "phone": "0912345678",
    "email": "test@example.com",
    "address": "台北市信義區...",
    "paymentMethod": "CREDIT_CARD",
    "recurring": false
  }
  ```

- **Response (200 OK)**
  ```json
  {
    "success": true,
    "donationId": "uuid-string",
    "paymentData": {
      "success": true,
      "formHtml": "<form>...</form>" // ECPay 或 NewebPay 會回傳
      // "paymentUrl": "https://..." // LinePay 會回傳
    }
  }
  ```

- **Response (400 / 500 Error)**
  ```json
  {
    "success": false,
    "error": "錯誤訊息"
  }
  ```

---

## 2. 金流回呼 Webhook

### `POST /api/webhooks/payment`
接收來自第三方金流服務（綠界、藍新、LINE Pay）的交易結果通知。

- **參數說明**：根據不同金流商，接收 `application/x-www-form-urlencoded` 或 `application/json`。需帶入 `gateway=ECPAY` 等 query 參數，例如：`/api/webhooks/payment?gateway=ECPAY`

- **處理邏輯**：
  1. 驗證來源簽章 (CheckMacValue / TradeSha)。
  2. 若狀態為成功，將資料庫 `donations` 表的狀態更新為 `SUCCESS`。
  3. 資料庫的 trigger 會自動將該筆金額加總至 `campaigns.current_amount`。

---

## 3. 物資需求相關 API (Materials)

### `GET /api/materials`
取得目前募集中（`is_active=true`）的物資需求列表。此 API 非常適合 Linebot 呼叫以回覆使用者的查詢。

- **Response (200 OK)**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "uuid-string",
        "item_name": "保暖冬被",
        "description": "全新或九成新...",
        "target_qty": 200,
        "current_qty": 145,
        "unit": "件",
        "is_urgent": true
      }
    ]
  }
  ```

### `POST /api/materials/donations`
民眾發起物資捐贈意願。

- **Request Body (JSON)**
  ```json
  {
    "requestId": "物資需求ID (uuid)",
    "quantity": 5,
    "donorName": "李小美",
    "phone": "0987654321",
    "email": "mei@example.com"
  }
  ```

- **Response (200 OK)**
  ```json
  {
    "success": true,
    "materialDonationId": "uuid-string",
    "message": "已成功記錄捐贈意願"
  }
  ```
