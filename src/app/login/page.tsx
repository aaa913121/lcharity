"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [mode, setMode] = useState<"login" | "register">("login")

  const handleOAuthLogin = async (provider: string) => {
    await signIn(provider, { callbackUrl: "/profile" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!email || !password) {
      setError("請輸入信箱與密碼")
      setIsLoading(false)
      return
    }

    try {
      if (mode === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        })
        const data = await res.json()
        
        if (!res.ok) {
          setError(data.message || "註冊失敗")
          setIsLoading(false)
          return
        }
        const loginResult = await signIn("credentials", {
          email,
          password,
          redirect: false,
        })

        if (loginResult?.error) {
          setError("註冊成功但自動登入失敗，請手動登入")
        } else {
          router.push("/profile")
        }
      } else {
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        })
        
        if (result?.error) {
          setError(result.error)
        } else {
          router.push("/profile")
        }
      }
    } catch (err) {
      setError("發生未預期錯誤，請稍後再試")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8">
        <Heart className="mx-auto h-12 w-12 text-red-500 fill-current" />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          登入數位公益平台
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          讓每一份愛心，都能精準傳遞
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-6">
        <Card className="shadow-lg border-t-4 border-t-primary">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl">{mode === "login" ? "信箱登入" : "註冊新帳號"}</CardTitle>
            <CardDescription>
              {mode === "login" ? "歡迎回來，請輸入您的帳號密碼" : "建立新帳號以開始您的公益之旅"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">電子信箱</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="your@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">密碼</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              
              {error && <p className="text-sm text-red-500">{error}</p>}
              
              <Button type="submit" className="w-full h-12 text-lg" disabled={isLoading}>
                {isLoading ? "處理中..." : (mode === "login" ? "登入" : "註冊並登入")}
              </Button>
            </form>
            
            <div 
              className="mt-6 p-4 border border-blue-100 bg-blue-50/50 rounded-lg cursor-pointer hover:bg-blue-100/50 transition-colors text-center"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
            >
              <span className="text-sm text-blue-700 font-semibold select-none">
                {mode === "login" ? "👉 還沒有帳號？點此註冊" : "👉 已有帳號？點此登入"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-lg">社群帳號快速登入</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              variant="outline"
              className="w-full h-12 text-md font-medium bg-white hover:bg-gray-50 text-gray-900 border border-gray-300"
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
              className="w-full h-12 text-md font-medium bg-[#06C755] hover:bg-[#05b34c] text-white border-transparent"
              onClick={() => handleOAuthLogin('line')}
            >
              <svg className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 10.3c0-4.3-5.4-7.8-12-7.8S0 6 0 10.3c0 3.8 4.3 7.1 9.9 7.7.4.1.9.3 1 .6l.3 1.8s.1.4.3.4c.2 0 .4-.2.6-.4l3.3-2.3c.2-.2.5-.3.8-.4 3.7-1 6.8-4.1 6.8-7.4z" />
              </svg>
              使用 LINE 帳號登入
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
