import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Handshake, Users2, Mail } from "lucide-react";

export default function JoinUsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            加入我們，擴大社會影響力
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            不論您是企業、社福機構還是對公益科技有熱忱的人才，我們都歡迎您的加入。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <Building2 className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">企業 ESG 合作</CardTitle>
              <CardDescription className="text-base mt-2">
                我們協助企業落實企業社會責任 (ESG)，透過數位平台進行物資捐贈或專案贊助，並提供完整的影響力報告與稅務憑證。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">索取企業合作簡報</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <Handshake className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">社福機構串接</CardTitle>
              <CardDescription className="text-base mt-2">
                若貴單位有資金或物資募集的需求，歡迎申請成為我們的合作專案。我們提供免費的數位勸募頁面與金流對帳系統。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">申請成為合作單位</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow md:col-span-2">
            <CardHeader>
              <Users2 className="h-10 w-10 text-primary mb-4" />
              <CardTitle className="text-2xl">人才招募</CardTitle>
              <CardDescription className="text-base mt-2">
                我們是一個充滿熱情的科技團隊，正尋找有志於「Tech for Good」的工程師、設計師與專案經理。
                目前開放職缺包含：全端工程師 (Next.js/Node.js)、UI/UX 設計師。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">查看所有職缺</Button>
            </CardContent>
          </Card>
        </div>

        <div className="bg-primary/5 rounded-2xl p-8 text-center border border-primary/10">
          <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">有其他的合作想法？</h2>
          <p className="text-gray-600 mb-6">歡迎隨時來信與我們聯繫，我們將盡快回覆您。</p>
          <a href="mailto:partner@lcharity.org.tw" className="text-lg font-medium text-primary hover:underline">
            partner@lcharity.org.tw
          </a>
        </div>
      </div>
    </main>
  );
}
