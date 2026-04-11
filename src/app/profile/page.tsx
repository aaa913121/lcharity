"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { User, FileText, Package, Settings, Download, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MOCK_DONATIONS = [
  { id: "D-260408-001", campaign: "偏鄉學童營養午餐計畫", amount: 1000, date: "2026-04-08", method: "信用卡", status: "SUCCESS", receipt: "下載 PDF" },
  { id: "D-260215-089", campaign: "獨居長者寒冬送暖行動", amount: 500, date: "2026-02-15", method: "Line Pay", status: "SUCCESS", receipt: "下載 PDF" },
  { id: "D-251210-442", campaign: "急難救助醫療專案", amount: 2000, date: "2025-12-10", method: "虛擬 ATM", status: "SUCCESS", receipt: "已上傳國稅局" },
];

const MOCK_MATERIALS = [
  { id: "M-260301-01", item: "成人紙尿褲 (M號)", qty: 5, unit: "包", date: "2026-03-01", status: "RECEIVED", tracking: "已簽收" },
  { id: "M-260405-12", item: "罐頭食品 (易開罐)", qty: 20, unit: "罐", date: "2026-04-05", status: "APPROVED", tracking: "待寄送 (代碼: 711-ABCDE)" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("history");
  const [userPhone, setUserPhone] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserPhone(user.phone || user.email || "善心人士");
      }
    };
    getUser();
  }, [supabase.auth]);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* 會員標題與摘要 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{userPhone ? `${userPhone}，您好！` : "您好！"}</h1>
              <p className="text-gray-500">感謝您與我們一同傳遞溫暖。您的愛心已幫助了許多人。</p>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Button variant="outline" className="flex-1 md:flex-none border-[#06C755] text-[#06C755] hover:bg-[#06C755]/10">
              <MessageCircle className="mr-2 h-4 w-4" />
              已綁定 Line 帳號
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-[600px] mb-8">
            <TabsTrigger value="history" className="flex gap-2"><FileText className="h-4 w-4" /> <span className="hidden sm:inline">資金捐款紀錄</span></TabsTrigger>
            <TabsTrigger value="materials" className="flex gap-2"><Package className="h-4 w-4" /> <span className="hidden sm:inline">物資捐贈狀態</span></TabsTrigger>
            <TabsTrigger value="profile" className="flex gap-2"><User className="h-4 w-4" /> <span className="hidden sm:inline">個人資料</span></TabsTrigger>
            <TabsTrigger value="settings" className="flex gap-2"><Settings className="h-4 w-4" /> <span className="hidden sm:inline">設定與偏好</span></TabsTrigger>
          </TabsList>

          {/* 資金捐款紀錄 */}
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>資金捐款紀錄</CardTitle>
                <CardDescription>檢視您過去的所有捐款，並下載年度電子收據。</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>日期</TableHead>
                      <TableHead>捐款專案</TableHead>
                      <TableHead>金額</TableHead>
                      <TableHead>付款方式</TableHead>
                      <TableHead>狀態</TableHead>
                      <TableHead className="text-right">收據/憑證</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MOCK_DONATIONS.map((donation) => (
                      <TableRow key={donation.id}>
                        <TableCell>{donation.date}</TableCell>
                        <TableCell className="font-medium">{donation.campaign}</TableCell>
                        <TableCell>NT$ {donation.amount.toLocaleString()}</TableCell>
                        <TableCell>{donation.method}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-500">已成功</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {donation.receipt.includes('國稅局') ? (
                            <span className="text-sm text-gray-500">{donation.receipt}</span>
                          ) : (
                            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                              <Download className="mr-2 h-4 w-4" /> {donation.receipt}
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 物資捐贈狀態 */}
          <TabsContent value="materials" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>物資捐贈進度追蹤</CardTitle>
                <CardDescription>查看您提交的物資捐贈意願審核狀態，以及物流追蹤資訊。</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>提交日期</TableHead>
                      <TableHead>捐贈物資</TableHead>
                      <TableHead>數量</TableHead>
                      <TableHead>狀態</TableHead>
                      <TableHead className="text-right">物流/備註</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MOCK_MATERIALS.map((mat) => (
                      <TableRow key={mat.id}>
                        <TableCell>{mat.date}</TableCell>
                        <TableCell className="font-medium">{mat.item}</TableCell>
                        <TableCell>{mat.qty} {mat.unit}</TableCell>
                        <TableCell>
                          {mat.status === 'RECEIVED' && <Badge className="bg-blue-500">已入庫完成</Badge>}
                          {mat.status === 'APPROVED' && <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">審核通過 (待寄出)</Badge>}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {mat.tracking}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 個人資料 */}
          <TabsContent value="profile" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>基本資料維護</CardTitle>
                <CardDescription>更新您的聯絡方式與報稅所需資訊。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">姓名</Label>
                    <Input id="name" defaultValue="王大明" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxId">身分證字號 (用於國稅局申報)</Label>
                    <Input id="taxId" defaultValue="A1234*****" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">電子信箱</Label>
                    <Input id="email" defaultValue="daming.wang@example.com" type="email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">聯絡電話</Label>
                    <Input id="phone" defaultValue={userPhone || ""} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">通訊地址</Label>
                    <Input id="address" defaultValue="台北市信義區信義路五段7號" />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button>儲存修改</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* 設定與偏好 */}
          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>通訊與隱私偏好</CardTitle>
                <CardDescription>管理您接收平台資訊的方式。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b">
                  <div>
                    <p className="font-medium">接收專案最新進度通知</p>
                    <p className="text-sm text-gray-500">當您捐助的專案有重大進展時，我們會發送 Email 或 Line 通知您。</p>
                  </div>
                  <Button variant="outline" size="sm">已開啟</Button>
                </div>
                <div className="flex items-center justify-between py-3 border-b">
                  <div>
                    <p className="font-medium">主動發送年度報稅提醒</p>
                    <p className="text-sm text-gray-500">每年五月報稅季前，主動發送年度捐款明細與國稅局上傳確認通知。</p>
                  </div>
                  <Button variant="outline" size="sm">已開啟</Button>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium text-red-600">帳號刪除</p>
                    <p className="text-sm text-gray-500">刪除帳號將無法恢復，您將無法查詢過去的捐款紀錄。</p>
                  </div>
                  <Button variant="destructive" size="sm">刪除帳號</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </main>
  );
}
