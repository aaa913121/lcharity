#!/bin/bash

# lcharity API 測試腳本
# 執行前請確保本地端伺服器 (npm run dev) 已經啟動在 Port 3000

BASE_URL="http://localhost:3000/api"

echo "======================================"
echo "測試 1: 取得物資需求列表 (GET /api/materials)"
echo "======================================"
curl -s -X GET "$BASE_URL/materials" | jq .
echo -e "\n\n"

echo "======================================"
echo "測試 2: 發起資金捐款 (POST /api/donations)"
echo "======================================"
curl -s -X POST "$BASE_URL/donations" \
     -H "Content-Type: application/json" \
     -d '{
           "amount": 1000,
           "identityType": "INDIVIDUAL",
           "name": "測試用戶",
           "phone": "0912345678",
           "email": "test@example.com",
           "paymentMethod": "LINE_PAY",
           "recurring": false
         }' | jq .
echo -e "\n\n"

echo "======================================"
echo "測試 3: 提交物資捐贈 (POST /api/materials/donations)"
echo "======================================"
curl -s -X POST "$BASE_URL/materials/donations" \
     -H "Content-Type: application/json" \
     -d '{
           "requestId": "m1",
           "quantity": 3,
           "donorName": "王大明",
           "phone": "0987654321",
           "email": "wang@example.com"
         }' | jq .
echo -e "\n"
