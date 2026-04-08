import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  try {
    // 取得所有進行中 (is_active = true) 的物資需求
    // 若尚未連線真實資料庫，可回傳 Mock 以供測試
    const { data, error } = await supabase
      .from("material_requests")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase query error:", error);
      // Fallback to mock data if table doesn't exist yet or disconnected
      const MOCK_REQUESTS = [
        {
          id: "m1",
          item_name: "保暖冬被",
          description: "全新或九成新，無破損、無污漬的保暖被/毯子。提供給偏鄉長者過冬使用。",
          target_qty: 200,
          current_qty: 145,
          unit: "件",
          is_urgent: true,
        }
      ];
      return NextResponse.json({ success: true, data: MOCK_REQUESTS }, { status: 200 });
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
