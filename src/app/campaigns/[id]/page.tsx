"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { WishList } from "@/components/donation/WishList";
import DonationForm from "@/components/donation/DonationForm";
import { ArrowLeft, Clock, DollarSign, PackageSearch, Users, MapPin, ChevronDown, ChevronUp } from "lucide-react";

export default function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [showDonationForm, setShowDonationForm] = useState(false);
  
  // 模擬依據 ID 獲取資料
  const campaign = {
    id: resolvedParams.id,
    title: resolvedParams.id === "1" ? "偏鄉學童營養午餐計畫" : resolvedParams.id === "2" ? "獨居長者寒冬送暖行動" : "急難救助醫療專案",
    description: "這是一個充滿意義的專案。在這裡我們將詳細介紹專案的目的、預期達成的效益以及資金與物資將如何被運用。您的每一分支持，都能實質幫助到需要幫助的人。\n\n根據《公益勸募條例》規定，本專案之所有收支皆會公開徵信，並定期由第三方會計師進行查核，確保資源妥善運用。如果您有任何疑問，也歡迎透過 Line 官方帳號與我們聯繫。",
    target_amount: 500000,
    current_amount: 320500,
    days_left: 15,
    needs_materials: resolvedParams.id !== "3",
    needs_volunteers: true, // 新增：是否需要義工
    volunteer_roles: [
      {
        role: "物資理貨與裝箱志工",
        date: "2026/04/20 (六) 14:00-18:00",
        location: "台北市信義區物流中心",
        target_count: 20,
        current_count: 12,
      },
      {
        role: "活動現場引導志工",
        date: "2026/04/21 (日) 09:00-16:00",
        location: "新北市偏鄉國小",
        target_count: 10,
        current_count: 10, // 已滿
      }
    ]
  };

  const progress = Math.min(100, Math.round((campaign.current_amount / campaign.target_amount) * 100));

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* 返回按鈕 */}
        <div className="mb-4">
          <Button variant="link" asChild className="px-0 text-muted-foreground hover:text-gray-900">
            <Link href="/campaigns"><ArrowLeft className="mr-2 h-4 w-4" /> 返回活動列表</Link>
          </Button>
        </div>

        <div className="space-y-8">
          {/* 專案標題與主視覺 */}
          <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
          <div className="h-48 md:h-64 bg-primary/10 flex items-center justify-center border-b">
             <span className="text-primary/40 font-bold text-2xl tracking-widest">[ 專案主視覺圖片佔位區 ]</span>
          </div>
          <div className="p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant={campaign.days_left <= 7 ? "destructive" : "secondary"} className="text-sm px-3 py-1">
                <Clock className="mr-1 h-3 w-3" /> 剩餘 {campaign.days_left} 天
              </Badge>
              <Badge variant="outline" className="text-sm px-3 py-1 text-gray-500">
                勸募字號：衛部救字第1121360000號
              </Badge>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
              {campaign.title}
            </h1>
            
            <p className="text-lg text-gray-600 whitespace-pre-line leading-relaxed mb-8">
              {campaign.description}
            </p>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* 進度區塊 */}
              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">目前募得金額</p>
                    <p className="text-4xl font-black text-primary">
                      NT$ {campaign.current_amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 font-medium mb-1">目標金額</p>
                    <p className="text-xl font-bold text-gray-900">
                      NT$ {campaign.target_amount.toLocaleString()}
                    </p>
                  </div>
                </div>
                <Progress value={progress} className="h-3" />
                <p className="text-right text-sm font-medium text-primary">{progress}% 達成率</p>
              </div>

              {/* 行動呼籲 */}
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-center">
                <h3 className="font-bold text-lg mb-4 text-center">邀請您參與支持</h3>
                <Button 
                  size="lg" 
                  className="w-full text-lg h-14 mb-4 shadow-md"
                  onClick={() => setShowDonationForm(!showDonationForm)}
                >
                  <DollarSign className="mr-2 h-5 w-5" /> 
                  {showDonationForm ? "收起捐款表單" : "立即捐款支持"}
                  {showDonationForm ? <ChevronUp className="ml-2 h-5 w-5" /> : <ChevronDown className="ml-2 h-5 w-5" />}
                </Button>
                {campaign.needs_materials && !showDonationForm && (
                  <p className="text-center text-sm text-gray-500 transition-opacity">
                    向下捲動查看本專案目前急需的物資清單與義工招募 👇
                  </p>
                )}
              </div>
            </div>

            {/* 展開的捐款表單 */}
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showDonationForm ? "max-h-[2500px] opacity-100 mt-12" : "max-h-0 opacity-0 mt-0"}`}>
              <div className="border-t pt-8">
                <DonationForm defaultCampaignId={campaign.id} hideRecurring={true} />
              </div>
            </div>
            
          </div>
        </div>

        {/* 專案進度與更新 (時間樹狀圖) */}
        <div className="pt-4">
          <div className="flex items-center gap-3 mb-8">
            <Clock className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              專案進度與更新
            </h2>
          </div>
          
          <div className="relative border-l-2 border-primary/20 ml-4 md:ml-6 space-y-10 pb-4">
            {[
              {
                date: "2026-04-10",
                title: "第一批物資順利送達！",
                content: "感謝各位志工的協助，第一批物資已經順利送達偏鄉學童手中，孩子們收到保暖衣物與營養品都非常開心。",
                images: ["https://placehold.co/600x400?text=Event+Photo+1", "https://placehold.co/600x400?text=Event+Photo+2"]
              },
              {
                date: "2026-04-05",
                title: "募資進度突破 60%",
                content: "感謝社會大眾的熱情響應，目前專案進度已經突破 60%！我們正在加緊腳步進行後續的物資採購與人力安排。",
                images: []
              },
              {
                date: "2026-03-20",
                title: "專案正式啟動",
                content: "開始對外勸募資金與物資，並同步招募現場志工。歡迎大家分享此專案，讓愛心傳遞出去。",
                images: []
              }
            ].map((update, index) => (
              <div key={index} className="relative pl-8 md:pl-10">
                {/* 節點圓點 */}
                <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-white border-2 border-primary shadow-sm" />
                
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{update.title}</h3>
                  <span className="text-sm font-medium text-gray-500">{update.date}</span>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-gray-700 leading-relaxed">
                  <p>{update.content}</p>
                  
                  {update.images && update.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {update.images.map((img, imgIdx) => (
                        <div key={imgIdx} className="relative h-48 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 group">
                           {/* Using standard img tag for prototype simplicity */}
                          <img 
                            src={img} 
                            alt={`Update Photo ${imgIdx + 1}`} 
                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105" 
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {/* 樹狀圖結尾圓點 */}
            <div className="absolute -left-[9px] bottom-0 h-4 w-4 rounded-full bg-gray-200 border-2 border-white" />
          </div>
        </div>

        {/* 招募義工專區 */}
        {campaign.needs_volunteers && (
          <div className="pt-8">
            <div className="flex items-center gap-3 mb-6">
              <Users className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                招募義工 (Volunteer Recruitment)
              </h2>
            </div>
            <p className="text-gray-600 mb-8 text-lg">
              本專案目前需要熱心的志工朋友協助，歡迎您一同加入我們的行列。
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {campaign.volunteer_roles.map((role, idx) => {
                const isFull = role.current_count >= role.target_count;
                return (
                  <Card key={idx} className={`flex flex-col ${isFull ? 'opacity-70 grayscale-[0.5]' : ''}`}>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-xl">{role.role}</CardTitle>
                        <Badge variant={isFull ? "secondary" : "default"} className={isFull ? "" : "bg-blue-500"}>
                          {isFull ? "已額滿" : "招募中"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" /> {role.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" /> {role.location}
                      </div>
                      <div className="space-y-1 mt-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">招募進度</span>
                          <span className="font-medium text-gray-900">
                            {role.current_count} / {role.target_count} 人
                          </span>
                        </div>
                        <Progress value={(role.current_count / role.target_count) * 100} className="h-2" />
                      </div>
                    </CardContent>
                    <CardContent className="pt-0">
                      <Button className="w-full" disabled={isFull} onClick={() => alert("感謝您的熱心！報名功能開發中...")}>
                        {isFull ? "報名已額滿" : "我要報名義工"}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* 物資需求看板 (僅在需要物資時顯示) */}
        {campaign.needs_materials && (
          <div className="pt-8">
            <div className="flex items-center gap-3 mb-6">
              <PackageSearch className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                物資需求看板 (Wish List)
              </h2>
            </div>
            <p className="text-gray-600 mb-8 text-lg">
              除了資金支持，本專案也急需以下實體物資。您可以點擊「我要捐贈」提交意願，審核通過後將產生專屬寄件代碼。
            </p>
            
            {/* 這裡直接嵌入之前做好的 WishList 元件 */}
            <WishList />
          </div>
        )}

        </div>
      </div>
    </main>
  );
}

