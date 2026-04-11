"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Heart, Globe, DollarSign, LogOut, User, Users, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User as SupabaseUser } from "@supabase/supabase-js";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
                <Heart className="h-6 w-6 text-red-500 fill-current" />
                <span>數位公益平台</span>
              </Link>
            </div>
            <nav className="ml-6 flex space-x-6">
              <Link
                href="/campaigns"
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  pathname.startsWith("/campaigns")
                    ? "border-primary text-gray-900"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                <Globe className="h-4 w-4 mr-1" />
                探索專案活動
              </Link>
              <Link
                href="/donate"
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  pathname === "/donate"
                    ? "border-primary text-gray-900"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                <DollarSign className="h-4 w-4 mr-1" />
                直接捐款
              </Link>
              <Link
                href="/volunteers"
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  pathname === "/volunteers"
                    ? "border-primary text-gray-900"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                <Users className="h-4 w-4 mr-1" />
                義工專區
              </Link>
              <Link
                href="/join-us"
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  pathname === "/join-us"
                    ? "border-primary text-gray-900"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                <UserPlus className="h-4 w-4 mr-1" />
                加入我們
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Button asChild variant="outline" className="text-sm">
                  <Link href="/profile">
                    <User className="h-4 w-4 mr-2" /> 會員中心
                  </Link>
                </Button>
                <Button variant="ghost" className="text-sm text-gray-500" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-1" /> 登出
                </Button>
              </>
            ) : (
              <Button asChild variant="default" className="text-sm">
                <Link href="/login">
                  登入 / 註冊
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
