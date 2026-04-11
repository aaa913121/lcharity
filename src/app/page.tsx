import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, ShieldCheck, Zap, PackageOpen, Users, TrendingUp, Award } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative bg-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-red-50/50 -skew-y-3 transform origin-top-left -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-16 w-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            讓每一份愛心，都能被精準看見
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            透明、安全、便捷。我們是一個全方位的數位公益媒合平台，確保您的善款與物資都能送達最需要的角落。
          </p>
          <div className="flex justify-center items-center">
            <Button asChild size="lg" className="text-lg px-10 h-14 w-full sm:w-auto rounded-full shadow-lg hover:shadow-xl transition-all">
              <Link href="/campaigns">
                探索公益活動 <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 近期成效 (Achievements) */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">近期成效與影響力</h2>
            <p className="mt-4 text-primary-foreground/80">在各位捐贈者的支持下，我們達成了以下里程碑</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-primary-foreground/20">
            <div className="py-4">
              <div className="flex justify-center mb-4"><TrendingUp className="h-10 w-10 text-red-300" /></div>
              <div className="text-5xl font-extrabold mb-2">12.5M+</div>
              <div className="text-lg text-primary-foreground/90">累計募得款項 (NT$)</div>
            </div>
            <div className="py-4">
              <div className="flex justify-center mb-4"><Users className="h-10 w-10 text-red-300" /></div>
              <div className="text-5xl font-extrabold mb-2">8,420</div>
              <div className="text-lg text-primary-foreground/90">受惠人次</div>
            </div>
            <div className="py-4">
              <div className="flex justify-center mb-4"><PackageOpen className="h-10 w-10 text-red-300" /></div>
              <div className="text-5xl font-extrabold mb-2">3,250</div>
              <div className="text-lg text-primary-foreground/90">成功媒合物資 (件)</div>
            </div>
          </div>
        </div>
      </section>

      {/* 合作夥伴 (Partners) */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center justify-center gap-2">
            <Award className="h-6 w-6 text-yellow-500" /> 近期合作與響應企業
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder for partner logos */}
            <div className="text-2xl font-black font-serif tracking-tighter">ABC科技</div>
            <div className="text-2xl font-black font-serif tracking-tighter">全球物流</div>
            <div className="text-2xl font-black font-serif tracking-tighter">陽光基金會</div>
            <div className="text-2xl font-black font-serif tracking-tighter">玉山愛心網</div>
            <div className="text-2xl font-black font-serif tracking-tighter">LINE TAIWAN</div>
          </div>
        </div>
      </section>

      {/* 平台優勢 (Features) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">平台三大優勢</h2>
            <p className="mt-4 text-lg text-gray-600">系統化管理，讓公益不再只是口號，而是可追溯的行動。</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">法規遵循與透明</h3>
              <p className="text-gray-600">
                自動開立符合《公益勸募條例》之電子收據，並支援年度財政部扣除額電子申報，保障稅務權益。
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">多元便捷支付</h3>
              <p className="text-gray-600">
                支援信用卡、Line Pay、ATM 虛擬帳號等多種金流，並提供 Line 帳號一鍵綁定與通知。
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <PackageOpen className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">物資精準媒合</h3>
              <p className="text-gray-600">
                建立動態需求看板，前置審核捐贈意願，避免資源浪費，確保每一件物資都能送達。
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
