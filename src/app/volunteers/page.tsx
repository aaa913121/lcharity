import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, ArrowRight, Star, AlertCircle } from "lucide-react";

// Mock data for volunteer opportunities
const MATCHED_OPPORTUNITIES = [
  {
    id: "v-01",
    campaign: "獨居長者寒冬送暖行動",
    role: "物資分發志工",
    date: "本週六 14:00 - 18:00",
    location: "台北市信義區",
    distance: "距您 2.5 公里",
    target_count: 10,
    current_count: 8,
    tags: ["適合新手", "急需支援"],
    match_reason: "因為您曾參與過「長者關懷」相關活動",
    is_urgent: true,
  },
  {
    id: "v-02",
    campaign: "偏鄉學童營養午餐計畫",
    role: "物資理貨與裝箱",
    date: "下週日 09:00 - 12:00",
    location: "新北市新店區 (物流中心)",
    distance: "距您 8 公里",
    target_count: 20,
    current_count: 5,
    tags: ["體力勞動", "團體報名佳"],
    match_reason: "目前尚缺 15 人，急需您的加入",
    is_urgent: false,
  },
  {
    id: "v-03",
    campaign: "社區課後輔導班",
    role: "數學輔導小老師",
    date: "每週三晚上 19:00 - 21:00",
    location: "台北市大安區",
    distance: "距您 3.1 公里",
    target_count: 3,
    current_count: 2,
    tags: ["長期志工", "需具備基礎教學能力"],
    match_reason: "地點距離您的通訊地址非常近",
    is_urgent: false,
  }
];

export default function VolunteersPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            義工快速媒合
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            我們根據您的過往參與紀錄、所在地區以及目前專案的緊急程度，為您推薦最適合的志工服務機會。
          </p>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 mb-8 flex items-start gap-4">
          <Star className="h-6 w-6 text-primary shrink-0 mt-1" />
          <div>
            <h2 className="text-lg font-bold text-gray-900">專屬為您推薦 (AI 智慧推薦)</h2>
            <p className="text-gray-600 mt-1">系統分析了您的資料（地點：台北市信義區），並為您挑選了以下急缺人手的公益活動。點擊「立即報名」即可參與！</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MATCHED_OPPORTUNITIES.map((opp) => (
            <Card key={opp.id} className={`flex flex-col hover:shadow-lg transition-all ${opp.is_urgent ? 'border-red-200' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={opp.is_urgent ? "destructive" : "secondary"}>
                    {opp.is_urgent ? "急缺人手" : "招募中"}
                  </Badge>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {opp.distance}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mb-1">{opp.campaign}</div>
                <CardTitle className="text-xl">{opp.role}</CardTitle>
                
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-700">
                    <Clock className="h-4 w-4 mr-2 text-gray-400" />
                    {opp.date}
                  </div>
                  <div className="flex items-center text-gray-700">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    {opp.location}
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Users className="h-4 w-4 mr-2 text-gray-400" />
                    招募進度：{opp.current_count} / {opp.target_count} 人 
                    <span className="ml-2 text-red-500 font-medium">(尚缺 {opp.target_count - opp.current_count} 人)</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t">
                  {opp.tags.map(tag => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>

                <div className="bg-blue-50 text-blue-700 p-3 rounded-md text-sm mt-4">
                  <strong>💡 推薦原因：</strong> {opp.match_reason}
                </div>

              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  立即報名 <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 pt-8 border-t">
          <p className="text-gray-500 mb-4">沒有找到適合的？您可以瀏覽所有專案，尋找更多志工機會。</p>
          <Button variant="outline" asChild>
            <Link href="/campaigns">前往探索專案活動</Link>
          </Button>
        </div>

      </div>
    </main>
  );
}
