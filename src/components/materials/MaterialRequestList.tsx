"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

// Mock data for UI design
const MOCK_REQUESTS = [
  {
    id: "m1",
    item_name: "保暖冬被",
    description: "全新或九成新，無破損、無污漬的保暖被/毯子。提供給偏鄉長者過冬使用。",
    target_qty: 200,
    current_qty: 145,
    unit: "件",
    is_urgent: true,
  },
  {
    id: "m2",
    item_name: "嬰幼兒奶粉 (階段一)",
    description: "全新未拆封，保存期限至少半年以上。為育幼院的嬰幼兒補充營養。",
    target_qty: 150,
    current_qty: 30,
    unit: "罐",
    is_urgent: true,
  },
  {
    id: "m3",
    item_name: "二手筆記型電腦",
    description: "功能正常，螢幕無破裂，具備基本文書處理及上網功能。提供給弱勢學童線上學習使用。",
    target_qty: 50,
    current_qty: 48,
    unit: "台",
    is_urgent: false,
  },
  {
    id: "m4",
    item_name: "成人紙尿褲 (M/L)",
    description: "全新未拆封，各大廠牌皆可。減輕獨居長者的長期照護負擔。",
    target_qty: 500,
    current_qty: 120,
    unit: "包",
    is_urgent: false,
  }
];

const donationSchema = z.object({
  quantity: z.number().min(1, { message: "捐贈數量至少為 1" }),
  donorName: z.string().min(1, { message: "請輸入捐贈者姓名" }),
  phone: z.string().min(8, { message: "請輸入有效的聯絡電話" }),
  email: z.string().email({ message: "請輸入有效的電子信箱" }),
});

export default function MaterialRequestList() {
  const [selectedItem, setSelectedItem] = useState<typeof MOCK_REQUESTS[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<z.infer<typeof donationSchema>>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      quantity: 1,
      donorName: "",
      phone: "",
      email: "",
    },
  });

  const onSubmit = (values: z.infer<typeof donationSchema>) => {
    alert(`已收到您的捐贈意願：\n物資：${selectedItem?.item_name}\n數量：${values.quantity} ${selectedItem?.unit}\n姓名：${values.donorName}\n\n請留意信箱中的物流寄送說明！`);
    setIsDialogOpen(false);
    form.reset();
  };

  const handleOpenDialog = (item: typeof MOCK_REQUESTS[0]) => {
    setSelectedItem(item);
    form.reset({ quantity: 1, donorName: "", phone: "", email: "" });
    setIsDialogOpen(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {MOCK_REQUESTS.map((req) => {
        const progressPercentage = Math.min(100, Math.round((req.current_qty / req.target_qty) * 100));
        const isCompleted = req.current_qty >= req.target_qty;

        return (
          <Card key={req.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{req.item_name}</CardTitle>
                {req.is_urgent && !isCompleted && (
                  <Badge variant="destructive" className="ml-2 whitespace-nowrap">
                    急缺
                  </Badge>
                )}
                {isCompleted && (
                  <Badge variant="secondary" className="ml-2 whitespace-nowrap bg-green-100 text-green-800 hover:bg-green-100">
                    已達標
                  </Badge>
                )}
              </div>
              <CardDescription className="line-clamp-3 min-h-[4.5rem]">
                {req.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm text-gray-600 font-medium">
                  <span>進度：{progressPercentage}%</span>
                  <span>{req.current_qty} / {req.target_qty} {req.unit}</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                disabled={isCompleted}
                onClick={() => handleOpenDialog(req)}
              >
                {isCompleted ? "感謝各界愛心" : "我要捐贈"}
              </Button>
            </CardFooter>
          </Card>
        );
      })}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>捐贈物資：{selectedItem?.item_name}</DialogTitle>
            <DialogDescription>
              請填寫您的聯絡資訊與預計捐贈的數量，我們將寄送詳細的寄送地址與注意事項至您的信箱。
            </DialogDescription>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>捐贈數量 ({selectedItem?.unit})</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        min="1" 
                        max={selectedItem ? selectedItem.target_qty - selectedItem.current_qty : 999}
                        {...field} 
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="donorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>聯絡人姓名</FormLabel>
                    <FormControl>
                      <Input placeholder="王小明" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>聯絡電話</FormLabel>
                    <FormControl>
                      <Input placeholder="0912345678" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>電子信箱</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="example@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-4 flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  取消
                </Button>
                <Button type="submit">確認捐贈</Button>
              </div>
            </form>
          </Form>

        </DialogContent>
      </Dialog>
    </div>
  );
}
