"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  Body,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableBody
} from "@/components/ui/table";
import { DollarSign, CheckCircle2, AlertCircle, ArrowUpRight, UploadCloud, RefreshCw } from "lucide-react";

// Mock Data
const SUMMARY_DATA = [
  { title: "今日捐款總額", amount: "NT$ 45,200", icon: <DollarSign className="h-4 w-4 text-muted-foreground" /> },
  { title: "成功筆數", amount: "32 筆", icon: <CheckCircle2 className="h-4 w-4 text-green-500" /> },
  { title: "待核實 (實體轉帳)", amount: "5 筆", icon: <AlertCircle className="h-4 w-4 text-yellow-500" /> },
  { title: "異常退款", amount: "1 筆", icon: <RefreshCw className="h-4 w-4 text-red-500" /> },
];

const RECENT_DONATIONS = [
  { id: "D-260408-001", name: "王*明", amount: 1000, method: "CREDIT_CARD", status: "SUCCESS", date: "2026-04-08 10:23" },
  { id: "D-260408-002", name: "李*華", amount: 500, method: "LINE_PAY", status: "SUCCESS", date: "2026-04-08 09:45" },
  { id: "D-260408-003", name: "陳*志", amount: 3000, method: "OFFLINE_TRANSFER", status: "PENDING", date: "2026-04-08 08:30", note: "末五碼 12345" },
  { id: "D-260408-004", name: "善心人士", amount: 5000, method: "VIRTUAL_ATM", status: "SUCCESS", date: "2026-04-07 23:15" },
  { id: "D-260408-005", name: "林*如", amount: 1000, method: "CREDIT_CARD", status: "FAILED", date: "2026-04-07 21:05" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">對帳儀表板</h2>
        <p className="text-muted-foreground mt-2">
          檢視每日捐款狀況、核實實體轉帳並處理異常訂單。
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_DATA.map((item, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {item.title}
              </CardTitle>
              {item.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.amount}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>最新捐款紀錄</CardTitle>
              <CardDescription>
                顯示最近 50 筆捐款訂單狀態。
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <UploadCloud className="h-4 w-4" />
              匯出報表
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>訂單編號</TableHead>
                  <TableHead>捐款人</TableHead>
                  <TableHead>金額</TableHead>
                  <TableHead>付款方式</TableHead>
                  <TableHead>狀態</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {RECENT_DONATIONS.map((donation) => (
                  <TableRow key={donation.id}>
                    <TableCell className="font-medium">{donation.id}</TableCell>
                    <TableCell>{donation.name}</TableCell>
                    <TableCell>NT$ {donation.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      {donation.method === "CREDIT_CARD" ? "信用卡" : 
                       donation.method === "LINE_PAY" ? "Line Pay" :
                       donation.method === "VIRTUAL_ATM" ? "虛擬 ATM" : "實體轉帳"}
                    </TableCell>
                    <TableCell>
                      {donation.status === "SUCCESS" && <Badge className="bg-green-500">已付款</Badge>}
                      {donation.status === "PENDING" && <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">待核實</Badge>}
                      {donation.status === "FAILED" && <Badge variant="destructive">失敗</Badge>}
                    </TableCell>
                    <TableCell className="text-right">
                      {donation.status === "PENDING" ? (
                        <Button size="sm" variant="default" className="bg-blue-600 hover:bg-blue-700">
                          人工核實
                        </Button>
                      ) : (
                        <Button size="sm" variant="ghost">
                          詳情 <ArrowUpRight className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-4 lg:col-span-2">
          <CardHeader>
            <CardTitle>待辦事項</CardTitle>
            <CardDescription>需要管理員介入的作業</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 border-yellow-200">
              <div className="space-y-1">
                <p className="text-sm font-medium text-yellow-800">實體轉帳回報未核實</p>
                <p className="text-xs text-yellow-600">有 5 筆回報需與存摺比對</p>
              </div>
              <Button size="sm" variant="outline" className="text-yellow-800 border-yellow-300">處理</Button>
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-lg bg-blue-50 border-blue-200">
              <div className="space-y-1">
                <p className="text-sm font-medium text-blue-800">物資捐贈待審核</p>
                <p className="text-xs text-blue-600">有 12 件物資意願等待確認</p>
              </div>
              <Button size="sm" variant="outline" className="text-blue-800 border-blue-300">審核</Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg bg-red-50 border-red-200">
              <div className="space-y-1">
                <p className="text-sm font-medium text-red-800">金流狀態不同步</p>
                <p className="text-xs text-red-600">偵測到 1 筆疑慮訂單</p>
              </div>
              <Button size="sm" variant="outline" className="text-red-800 border-red-300">同步</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
