"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from '@/utils/supabase/client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Smartphone } from "lucide-react"

export default function LoginPage() {
  const supabase = createClient()
  const router = useRouter()
  
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"PHONE" | "OTP">("PHONE")
  const [isLoading, setIsLoading] = useState(false)

  const handleOAuthLogin = async (provider: 'google' | 'line') => {
    await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/profile`,
      },
    })
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phone) return
    
    // 台灣手機號碼加上 +886 國碼
    const formattedPhone = phone.startsWith('0') ? `+886${phone.substring(1)}` : phone;

    setIsLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    })
    
    setIsLoading(false)
    
    if (error) {
      alert("發送驗證碼失敗：" + error.message)
    } else {
      setStep("OTP")
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otp) return
    
    const formattedPhone = phone.startsWith('0') ? `+886${phone.substring(1)}` : phone;

    setIsLoading(true)
    const { data, error } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token: otp,
      type: 'sms',
    })
    
    setIsLoading(false)
    
    if (error) {
      alert("驗證失敗：" + error.message)
    } else if (data.user) {
      router.push("/profile")
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8">
        <Heart className="mx-auto h-12 w-12 text-red-500 fill-current" />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          登入數位公益平台
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          讓每一份愛心，都能精準傳遞
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="shadow-lg border-t-4 border-t-primary">
          <Tabs defaultValue="phone" className="w-full">
            <CardHeader className="pb-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="phone">手機號碼</TabsTrigger>
                <TabsTrigger value="social">社群帳號</TabsTrigger>
              </TabsList>
            </CardHeader>
            <CardContent>
              
              {/* 手機號碼登入 */}
              <TabsContent value="phone" className="mt-0">
                {step === "PHONE" ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div className="text-center mb-6">
                      <CardTitle className="text-xl">手機號碼註冊 / 登入</CardTitle>
                      <CardDescription className="mt-2">請輸入您的手機號碼，我們將發送簡訊驗證碼給您。首次登入即自動註冊。</CardDescription>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">手機號碼</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="0912345678" 
                          className="pl-10 h-12"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                      <p className="text-xs text-gray-500 pt-2">
                        注意：本機開發環境預設將 OTP 驗證碼印在終端機 (Terminal) 中，請留意後台日誌。
                      </p>
                    </div>
                    <Button type="submit" className="w-full h-12 text-lg" disabled={isLoading || !phone}>
                      {isLoading ? "發送中..." : "取得驗證碼"}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="text-center mb-6">
                      <CardTitle className="text-xl">輸入驗證碼</CardTitle>
                      <CardDescription className="mt-2">已發送簡訊驗證碼至 {phone}</CardDescription>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="otp">驗證碼</Label>
                      <Input 
                        id="otp" 
                        type="text" 
                        placeholder="請輸入驗證碼" 
                        className="text-center tracking-[0.5em] text-lg h-12 font-mono"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full h-12 text-lg" disabled={isLoading || otp.length < 6}>
                      {isLoading ? "驗證中..." : "確認登入"}
                    </Button>
                    <Button type="button" variant="ghost" className="w-full" onClick={() => setStep("PHONE")}>
                      回上一步修改號碼
                    </Button>
                  </form>
                )}
              </TabsContent>

              {/* 社群帳號登入 */}
              <TabsContent value="social" className="mt-0">
                <div className="text-center mb-6">
                  <CardTitle className="text-xl">社群帳號快速登入</CardTitle>
                  <CardDescription className="mt-2">一鍵登入，不需記憶密碼，方便快速綁定。</CardDescription>
                </div>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    className="w-full h-12 text-lg font-medium bg-white hover:bg-gray-50 text-gray-900 border border-gray-300"
                    onClick={() => handleOAuthLogin('google')}
                  >
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    使用 Google 帳號登入
                  </Button>

                  <Button
                    className="w-full h-12 text-lg font-medium bg-[#06C755] hover:bg-[#05b34c] text-white border-transparent"
                    onClick={() => handleOAuthLogin('line')}
                  >
                    <svg className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 10.3c0-4.3-5.4-7.8-12-7.8S0 6 0 10.3c0 3.8 4.3 7.1 9.9 7.7.4.1.9.3 1 .6l.3 1.8s.1.4.3.4c.2 0 .4-.2.6-.4l3.3-2.3c.2-.2.5-.3.8-.4 3.7-1 6.8-4.1 6.8-7.4z" />
                    </svg>
                    使用 LINE 帳號登入
                  </Button>
                </div>
              </TabsContent>

            </CardContent>
          </Tabs>
        </Card>
      </div>
    </main>
  )
}
