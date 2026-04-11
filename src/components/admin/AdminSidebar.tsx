import Link from "next/link";
import { LayoutDashboard, Users, ListOrdered, Settings, ActivitySquare, HeartHandshake } from "lucide-react";

export function AdminSidebar() {
  return (
    <div className="hidden md:flex flex-col w-64 bg-gray-900 border-r min-h-screen text-white">
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <Link href="/admin/dashboard" className="text-xl font-bold flex items-center gap-2">
          <HeartHandshake className="h-6 w-6 text-primary" />
          <span>公益平台後台</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 bg-gray-800 text-white rounded-md">
          <LayoutDashboard className="h-5 w-5" />
          對帳儀表板
        </Link>
        <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
          <Users className="h-5 w-5" />
          捐款人管理
        </Link>
        <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
          <ListOrdered className="h-5 w-5" />
          捐款訂單
        </Link>
        <Link href="/admin/materials" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
          <ActivitySquare className="h-5 w-5" />
          物資審核
        </Link>
        <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
          <Settings className="h-5 w-5" />
          系統設定
        </Link>
      </nav>
    </div>
  );
}
