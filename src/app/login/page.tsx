"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from '@/utils/supabase/client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart } from "lucide-react"

export default function LoginPage() {
  const supabase = createClient()
  const router = useRouter()
  
  const [countryCode, setCountryCode] = useState("+886")
  const [phone, setPhone] = useState("")
  const [phoneError, setPhoneError] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"PHONE" | "OTP">("PHONE")
  const [isLoading, setIsLoading] = useState(false)

  const handleOAuthLogin = async (provider: string) => {
    await supabase.auth.signInWithOAuth({
      provider: provider as any,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/profile`,
      },
    })
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '')
    if (countryCode === "+886") {
      // 台灣手機號碼最多 10 碼
      if (val.length > 10) val = val.slice(0, 10)
    }
    setPhone(val)
    if (phoneError) setPhoneError("")
  }

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    setPhoneError("")
    
    if (!phone) {
      setPhoneError("請輸入手機號碼")
      return
    }

    const cleanPhone = phone.replace(/\D/g, '')
    
    if (countryCode === "+886") {
      // 驗證台灣手機號碼格式 (允許 09xx 或 9xx)
      const phoneRegex = /^(09\d{8}|9\d{8})$/
      if (!phoneRegex.test(cleanPhone)) {
        setPhoneError(`字數錯誤或格式不符，請輸入完整的台灣手機號碼 (目前輸入 ${cleanPhone.length} 碼)`)
        return
      }
    } else {
       if (cleanPhone.length < 5) {
         setPhoneError("字數過短，請輸入有效的手機號碼")
         return
       }
    }

    // 格式化為 E.164
    const formattedPhone = countryCode === "+886" && cleanPhone.startsWith('0') 
      ? `+886${cleanPhone.substring(1)}` 
      : `${countryCode}${cleanPhone}`;

    setIsLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: formattedPhone,
      })
      
      setIsLoading(false)
      
      if (error) {
        setPhoneError("發送驗證碼失敗：" + error.message)
      } else {
        setStep("OTP")
      }
    } catch (err) {
      setIsLoading(false)
      setPhoneError("系統發生未預期錯誤，請稍後再試")
    }
  }

  const handleVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!otp) return
    
    const cleanPhone = phone.replace(/\D/g, '')
    const formattedPhone = countryCode === "+886" && cleanPhone.startsWith('0') 
      ? `+886${cleanPhone.substring(1)}` 
      : `${countryCode}${cleanPhone}`;

    setIsLoading(true)
    try {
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
    } catch (err) {
      setIsLoading(false)
      alert("驗證系統發生未預期錯誤，請稍後再試")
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
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <CardTitle className="text-xl">手機號碼註冊 / 登入</CardTitle>
                      <CardDescription className="mt-2">請輸入您的手機號碼，我們將發送簡訊驗證碼給您。首次登入即自動註冊。</CardDescription>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">手機號碼</Label>
                      <div className="flex gap-2">
                        <div className="relative w-[130px]">
                          <select
                            className="w-full h-12 appearance-none rounded-lg border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={countryCode}
                            onChange={(e) => {
                              setCountryCode(e.target.value)
                              setPhone("")
                              setPhoneError("")
                            }}
                          >
                            <option value="+886">🇹🇼 台灣 (+886)</option>
                            <option value="+852">🇭🇰 香港 (+852)</option>
                            <option value="+853">🇲🇴 澳門 (+853)</option>
                            <option value="+81">🇯🇵 日本 (+81)</option>
                            <option value="+82">🇰🇷 韓國 (+82)</option>
                            <option value="+65">🇸🇬 新加坡 (+65)</option>
                            <option value="+60">🇲🇾 馬來西亞 (+60)</option>
                            <option value="+1">🇺🇸 美/加 (+1)</option>
                            <option value="+44">🇬🇧 英國 (+44)</option>
                            <option value="+61">🇦🇺 澳洲 (+61)</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                          </div>
                        </div>
                        <input 
                          id="phone" 
                          type="tel" 
                          placeholder={countryCode === "+886" ? "0912345678" : "輸入手機號碼"} 
                          className={`flex-1 h-12 w-full rounded-lg border ${phoneError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-primary/20'} bg-white px-3 text-base focus:outline-none focus:ring-2`}
                          value={phone}
                          onChange={handlePhoneChange}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              handleSendOtp()
                            }
                          }}
                        />
                      </div>
                      {phoneError && <p className="text-sm text-red-500 pt-1 font-medium">{phoneError}</p>}
                      {process.env.NODE_ENV === 'development' && (
                        <p className="text-xs text-gray-500 pt-2">
                          注意：本機開發環境預設將 OTP 驗證碼印在終端機 (Terminal) 中，請留意後台日誌。
                        </p>
                      )}
                    </div>
                    <Button type="button" onClick={handleSendOtp} className="w-full h-12 text-lg" disabled={isLoading}>
                      {isLoading ? "發送中..." : "取得驗證碼"}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <CardTitle className="text-xl">輸入驗證碼</CardTitle>
                      <CardDescription className="mt-2">已發送簡訊驗證碼至 {countryCode} {phone}</CardDescription>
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
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            if (otp.length === 6) handleVerifyOtp()
                          }
                        }}
                      />
                    </div>
                    <Button type="button" onClick={handleVerifyOtp} className="w-full h-12 text-lg" disabled={isLoading || otp.length < 6}>
                      {isLoading ? "驗證中..." : "確認登入"}
                    </Button>
                    <Button type="button" variant="ghost" className="w-full" onClick={() => setStep("PHONE")}>
                      回上一步修改號碼
                    </Button>
                  </div>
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
