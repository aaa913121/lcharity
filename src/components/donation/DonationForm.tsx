"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { processDonation } from "@/app/actions/donate";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const formSchema = z.object({
  amount: z.number().min(100, { message: "最低捐款金額為 100 元" }),
  customAmount: z.number().optional(),
  identityType: z.enum(["INDIVIDUAL", "CORPORATE", "FOREIGNER", "ANONYMOUS"]),
  name: z.string().min(1, { message: "請輸入姓名或抬頭" }),
  taxId: z.string().optional(), // 身分證或統編
  uiNo: z.string().optional(), // 統一證號
  phone: z.string().min(8, { message: "請輸入有效的聯絡電話" }),
  email: z.string().email({ message: "請輸入有效的電子信箱" }),
  address: z.string().optional(),
  paymentMethod: z.enum(["CREDIT_CARD", "VIRTUAL_ATM", "LINE_PAY", "OFFLINE_TRANSFER"]),
  needReceipt: z.boolean(),
  recurring: z.boolean(),
}).superRefine((data, ctx) => {
  if (data.identityType === "INDIVIDUAL" && !data.taxId && data.needReceipt) {
    ctx.addIssue({
      path: ["taxId"],
      code: z.ZodIssueCode.custom,
      message: "個人需提供身分證字號以上傳國稅局",
    });
  }
  if (data.identityType === "CORPORATE" && (!data.taxId || data.taxId.length !== 8)) {
    ctx.addIssue({
      path: ["taxId"],
      code: z.ZodIssueCode.custom,
      message: "企業需提供有效的 8 碼統一編號",
    });
  }
  if (data.identityType === "FOREIGNER" && !data.uiNo && data.needReceipt) {
    ctx.addIssue({
      path: ["uiNo"],
      code: z.ZodIssueCode.custom,
      message: "外籍人士需提供統一證號",
    });
  }
});

const PRESET_AMOUNTS = [500, 1000, 3000, 5000];

export default function DonationForm({ defaultCampaignId, hideRecurring = false }: { defaultCampaignId?: string, hideRecurring?: boolean }) {
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 1000,
      identityType: "INDIVIDUAL",
      name: "",
      taxId: "",
      uiNo: "",
      phone: "",
      email: "",
      address: "",
      paymentMethod: "CREDIT_CARD",
      needReceipt: true,
      recurring: false,
    },
  });

  const watchIdentityType = form.watch("identityType");
  const watchAmount = form.watch("amount");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Override amount if custom is selected
      if (isCustomAmount && values.customAmount) {
        values.amount = values.customAmount;
      }
      
      const payload = {
        ...values,
        campaignId: defaultCampaignId,
      };

      const result = await processDonation(payload);
      
      if (result.success) {
        if (result.paymentData) {
          if (result.paymentData.formHtml) {
            // ECPay or NewebPay: create a temporary div, set innerHTML to the form, and let the script run
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = result.paymentData.formHtml;
            document.body.appendChild(tempDiv);
            
            // The script tag inside innerHTML won't execute automatically, we need to find the form and submit it
            const form = tempDiv.querySelector('form');
            if (form) {
              form.submit();
            }
          } else if (result.paymentData.paymentUrl) {
            // Line Pay: redirect to URL
            window.location.href = result.paymentData.paymentUrl;
          }
        } else if (values.paymentMethod === "OFFLINE_TRANSFER") {
           alert("捐款訂單已建立！訂單編號：" + result.donationId + "\n請留意您的信箱以獲取匯款帳號。");
           window.location.href = "/profile"; // Navigate back to profile or a success page
        } else {
           alert("捐款訂單已建立！訂單編號：" + result.donationId);
           window.location.href = "/profile"; // Default success redirect
        }
      } else {
        alert("建立捐款訂單失敗：" + result.error);
      }
    } catch (error) {
      console.error(error);
      alert("系統發生非預期的錯誤，請稍後再試。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg border-t-4 border-t-primary">
      <CardHeader>
        <CardTitle className="text-2xl text-center">支持我們的公益專案</CardTitle>
        <CardDescription className="text-center">
          您的每一分捐款，都將為社會帶來溫暖的改變。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Step 1: 捐款金額與頻率 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">1. 選擇捐款方案</h3>
              
              {!hideRecurring && (
                <Tabs defaultValue="onetime" className="w-full" onValueChange={(v) => form.setValue('recurring', v === 'recurring')}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="onetime">單筆捐款</TabsTrigger>
                    <TabsTrigger value="recurring">定期定額 (每月)</TabsTrigger>
                  </TabsList>
                </Tabs>
              )}

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>捐款金額 (NT$)</FormLabel>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-2">
                      {PRESET_AMOUNTS.map((amt) => (
                        <Button
                          key={amt}
                          type="button"
                          variant={!isCustomAmount && field.value === amt ? "default" : "outline"}
                          onClick={() => {
                            setIsCustomAmount(false);
                            field.onChange(amt);
                          }}
                        >
                          {amt}
                        </Button>
                      ))}
                      <Button
                        type="button"
                        variant={isCustomAmount ? "default" : "outline"}
                        onClick={() => setIsCustomAmount(true)}
                      >
                        自訂金額
                      </Button>
                    </div>
                    {isCustomAmount && (
                      <FormField
                        control={form.control}
                        name="customAmount"
                        render={({ field: customField }) => (
                          <FormItem className="mt-4">
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="請輸入自訂金額" 
                                {...customField} 
                                onChange={(e) => customField.onChange(Number(e.target.value))}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Step 2: 捐款人身份與資料 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">2. 填寫捐款人資料</h3>
              
              <FormField
                control={form.control}
                name="identityType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>捐贈者身份</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-wrap gap-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl><RadioGroupItem value="INDIVIDUAL" /></FormControl>
                          <FormLabel className="font-normal">個人</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl><RadioGroupItem value="CORPORATE" /></FormControl>
                          <FormLabel className="font-normal">企業/法人</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl><RadioGroupItem value="FOREIGNER" /></FormControl>
                          <FormLabel className="font-normal">外籍人士</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl><RadioGroupItem value="ANONYMOUS" /></FormControl>
                          <FormLabel className="font-normal">匿名捐款</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{watchIdentityType === 'CORPORATE' ? '企業名稱/抬頭' : (watchIdentityType === 'ANONYMOUS' ? '顯示名稱 (如：善心人士)' : '姓名')}</FormLabel>
                      <FormControl>
                        <Input placeholder="請輸入名稱" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {watchIdentityType === "INDIVIDUAL" && (
                  <FormField
                    control={form.control}
                    name="taxId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>身分證字號</FormLabel>
                        <FormControl>
                          <Input placeholder="A123456789 (用於上傳國稅局)" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {watchIdentityType === "CORPORATE" && (
                  <FormField
                    control={form.control}
                    name="taxId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>統一編號</FormLabel>
                        <FormControl>
                          <Input placeholder="12345678" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {watchIdentityType === "FOREIGNER" && (
                  <FormField
                    control={form.control}
                    name="uiNo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>統一證號 (UI No.)</FormLabel>
                        <FormControl>
                          <Input placeholder="居留證號" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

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
                      <FormDescription>我們將寄送電子收據與交易通知至此信箱</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {watchIdentityType !== "ANONYMOUS" && (
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>通訊地址</FormLabel>
                      <FormControl>
                        <Input placeholder="請輸入完整地址" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            {/* Step 3: 付款方式 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">3. 選擇付款方式</h3>
              
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="選擇付款方式" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="CREDIT_CARD">信用卡 {hideRecurring ? "(單次捐款)" : "(支援單次/定期定額)"}</SelectItem>
                        <SelectItem value="LINE_PAY">Line Pay</SelectItem>
                        <SelectItem value="VIRTUAL_ATM">ATM 虛擬帳號</SelectItem>
                        <SelectItem value="OFFLINE_TRANSFER">實體銀行匯款 (需上傳憑證)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full text-lg h-12" disabled={isSubmitting}>
              {isSubmitting ? "處理中..." : `前往付款 NT$ ${isCustomAmount ? form.watch("customAmount") || 0 : watchAmount}`}
            </Button>

          </form>
        </Form>
      </CardContent>
    </Card>
  );
}