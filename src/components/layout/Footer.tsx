import Link from "next/link";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & About */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <Link href="/" className="text-xl font-bold text-white flex items-center gap-2">
              <Heart className="h-6 w-6 text-red-500 fill-current" />
              <span>數位公益平台</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              致力於打造透明、安全且便捷的公益媒合環境。讓每一份愛心都能被精準看見，傳遞到最需要的角落。
            </p>
            <div className="flex space-x-4 pt-2">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors font-medium text-sm">
                Facebook
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors font-medium text-sm">
                LINE
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors font-medium text-sm">
                Instagram
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 space-y-4">
            <h3 className="text-white font-semibold text-lg">快速連結</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/campaigns" className="hover:text-primary transition-colors">探索專案活動</Link></li>
              <li><Link href="/donate" className="hover:text-primary transition-colors">資金捐獻</Link></li>
              <li><Link href="/materials" className="hover:text-primary transition-colors">物資需求看板</Link></li>
              <li><Link href="/volunteers" className="hover:text-primary transition-colors">義工專區</Link></li>
              <li><Link href="/join-us" className="hover:text-primary transition-colors">加入我們</Link></li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="col-span-1 space-y-4">
            <h3 className="text-white font-semibold text-lg">條款與政策</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">服務條款</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">隱私權政策</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">捐款退費須知</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">公開徵信專區</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">年度財務報告</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 space-y-4">
            <h3 className="text-white font-semibold text-lg">聯絡我們</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gray-500 shrink-0" />
                <span>(02) 2345-6789<br/><span className="text-xs text-gray-500">週一至週五 09:00-18:00</span></span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gray-500 shrink-0" />
                <span>service@lcharity.org.tw</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-500 shrink-0" />
                <span>110 台北市信義區信義路五段7號 (台北101大樓)</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} 財團法人數位公益平台. All rights reserved.</p>
          <p>勸募許可文號：衛部救字第1121360000號</p>
        </div>
      </div>
    </footer>
  );
}
