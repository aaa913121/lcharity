import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { createClient } from "@/utils/supabase/server";

export default async function CampaignsPage() {
  const supabase = await createClient();
  
  // 獲取專案資料
  const { data: campaigns, error } = await supabase
    .from('campaigns')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Error fetching campaigns:", error);
  }

  // 獲取所有專案的物資需求以判斷是否需要物資
  const { data: materials } = await supabase
    .from('material_requests')
    .select('campaign_id')
    .eq('is_active', true);

  const campaignNeedsMaterials = new Set(materials?.map(m => m.campaign_id));

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            探索公益專案活動
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            選擇您關心的公益主題進行深入了解。您可以選擇直接捐款支持，或檢視該專案是否有物資需求並進行捐贈。
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns?.map((campaign) => {
            const targetAmount = Number(campaign.target_amount) || 1;
            const currentAmount = Number(campaign.current_amount) || 0;
            const progress = Math.min(100, Math.round((currentAmount / targetAmount) * 100));
            
            // 計算剩餘天數
            const endDate = new Date(campaign.end_date);
            const today = new Date();
            const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
            const needsMaterials = campaignNeedsMaterials.has(campaign.id);

            return (
              <Card key={campaign.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    {daysLeft > 0 ? (
                      <Badge variant={daysLeft <= 7 ? "destructive" : "secondary"}>
                        剩餘 {daysLeft} 天
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-gray-500 border-gray-400">已結束</Badge>
                    )}
                    {needsMaterials && (
                      <Badge variant="outline" className="text-primary border-primary">
                        募物資中
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl leading-tight">{campaign.title}</CardTitle>
                  <CardDescription className="line-clamp-3 mt-2">
                    {campaign.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-2 mt-auto">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">募款進度</span>
                      <span className="font-medium text-gray-900">
                        {progress}%
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-500 pt-1">
                      <span>NT$ {currentAmount.toLocaleString()}</span>
                      <span>目標 NT$ {targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button asChild className="w-full text-md h-11">
                    <Link href={`/campaigns/${campaign.id}`}>了解詳情與參與</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
          
          {(!campaigns || campaigns.length === 0) && (
            <div className="col-span-full text-center py-12 text-gray-500">
              目前尚無開放中的專案活動。
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

