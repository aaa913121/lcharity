"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, UploadCloud } from "lucide-react";

// Mock Data representing "material_requests" table
const MOCK_WISH_LIST = [
  {
    id: "1",
    item_name: "成人紙尿褲 (M號)",
    description: "安養院長輩日常所需，需求量大。",
    target_qty: 100,
    current_qty: 45,
    unit: "包",
    is_urgent: true,
  },
  {
    id: "2",
    item_name: "營養補充品 (安素/亞培)",
    description: "提供給無法正常進食的重症病患。",
    target_qty: 50,
    current_qty: 50,
    unit: "箱",
    is_urgent: false,
  },
  {
    id: "3",
    item_name: "輪椅 (一般型)",
    description: "供社區行動不便長者借用，需全新或九成新。",
    target_qty: 10,
    current_qty: 2,
    unit: "台",
    is_urgent: true,
  },
  {
    id: "4",
    item_name: "罐頭食品 (易開罐)",
    description: "偏鄉弱勢家庭物資包，效期需大於六個月。",
    target_qty: 500,
    current_qty: 120,
    unit: "罐",
    is_urgent: false,
  }
];

export function WishList() {
  const [selectedItem, setSelectedItem] = useState<typeof MOCK_WISH_LIST[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleDonateClick = (item: typeof MOCK_WISH_LIST[0]) => {
    setSelectedItem(item);
    setIsDialogOpen(true);
  };

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`已送出捐贈意願：${selectedItem?.item_name}\n後續將由系統發送物流代碼或專人聯繫。`);
    setIsDialogOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_WISH_LIST.map((item) => {
          const progressPercentage = Math.min(100, Math.round((item.current_qty / item.target_qty) * 100));
          const isFulfilled = item.current_qty >= item.target_qty;

          return (
            <Card key={item.id} className={`flex flex-col ${isFulfilled ? 'opacity-70 grayscale-[0.5]' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-xl flex items-center gap-2">
                      {item.item_name}
                      {isFulfilled && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 min-h-[2.5rem]">
                      {item.description}
                    </CardDescription>
                  </div>
                  {item.is_urgent && !isFulfilled && (
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      急需
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">募集進度</span>
                    <span className="font-medium text-gray-900">
                      {item.current_qty} / {item.target_qty} {item.unit} ({progressPercentage}%)
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button 
                  className="w-full" 
                  disabled={isFulfilled}
                  onClick={() => handleDonateClick(item)}
                >
                  {isFulfilled ? "募集達標" : "我要捐贈"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>提交捐贈意願</DialogTitle>
            <DialogDescription>
              您欲捐贈：<span className="font-bold text-primary">{selectedItem?.item_name}</span>
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleDonationSubmit} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">預計捐贈數量 ({selectedItem?.unit})</Label>
              <Input 
                id="quantity" 
                type="number" 
                min={1} 
                max={selectedItem ? selectedItem.target_qty - selectedItem.current_qty : 999}
                defaultValue={1}
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">物資狀況與備註</Label>
              <Input id="notes" placeholder="例如：全新未拆封、效期至2026/12" required />
            </div>

            <div className="space-y-2">
              <Label>上傳照片 (選填，可加速審核)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-primary cursor-pointer transition-colors">
                <UploadCloud className="h-8 w-8 mb-2" />
                <span className="text-sm">點擊上傳或拖曳圖片至此</span>
              </div>
            </div>

            <div className="bg-yellow-50 text-yellow-800 text-sm p-3 rounded-md mt-4">
              <strong>💡 捐物須知：</strong> 提交意願後，系統將進行初步審核。審核通過後，您會收到專屬的物流寄件代碼，請憑代碼寄出物資。
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                取消
              </Button>
              <Button type="submit">送出審核</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
