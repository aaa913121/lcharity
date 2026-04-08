"use server";

import { createClient } from "@supabase/supabase-js";
import { getPaymentProvider, PaymentGatewayType } from "@/lib/payment/factory";

// Initialize Supabase client for server-side
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
// Prioritize Service Role Key for backend operations to bypass RLS, fallback to Anon Key
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export async function processDonation(data: any) {
  try {
    // 1. 查找或建立捐贈者 (Donor)
    let donorId;

    // 嘗試以 email 尋找現有捐贈者
    if (data.email) {
      const { data: existingDonors, error: searchError } = await supabase
        .from("donors")
        .select("id")
        .eq("email", data.email)
        .limit(1);

      if (searchError) {
        console.error("搜尋捐贈者時發生錯誤:", searchError);
        return { success: false, error: "無法確認捐贈者資料" };
      }

      if (existingDonors && existingDonors.length > 0) {
        donorId = existingDonors[0].id;
      }
    }

    // 若無現有捐贈者，則新增一筆
    if (!donorId) {
      const { data: newDonor, error: insertError } = await supabase
        .from("donors")
        .insert({
          identity_type: data.identityType,
          name: data.name || "匿名",
          tax_id: data.identityType === "FOREIGNER" ? data.uiNo : data.taxId,
          phone: data.phone,
          email: data.email,
          address: data.address,
        })
        .select("id")
        .single();

      if (insertError) {
        console.error("建立捐贈者時發生錯誤:", insertError);
        return { success: false, error: "無法建立捐贈者資料" };
      }
      donorId = newDonor.id;
    }

    // 2. 建立捐款紀錄 (Donation)
    const { data: donation, error: donationError } = await supabase
      .from("donations")
      .insert({
        donor_id: donorId,
        amount: data.amount,
        payment_method: data.paymentMethod,
        status: "PENDING", // 初始化為 PENDING
        recurring: data.recurring,
      })
      .select("id")
      .single();

    if (donationError) {
      console.error("建立捐款紀錄時發生錯誤:", donationError);
      return { success: false, error: "無法建立捐款紀錄" };
    }

    // 3. 呼叫金流服務初始化付款
    let gateway: PaymentGatewayType = "ECPAY"; // Default
    if (data.paymentMethod === "LINE_PAY") {
      gateway = "LINEPAY";
    } else if (data.paymentMethod === "CREDIT_CARD") {
      gateway = "ECPAY"; // 可透過環境變數切換 ECPAY 或 NEWEBPAY
    } else if (data.paymentMethod === "VIRTUAL_ATM") {
      gateway = "ECPAY";
    }

    // 實體匯款不需呼叫金流
    let paymentData = null;
    if (data.paymentMethod !== "OFFLINE_TRANSFER") {
      const provider = getPaymentProvider(gateway);
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
      paymentData = await provider.createPayment({
        donationId: donation.id,
        amount: data.amount,
        productName: "財團法人數位捐獻平台 - 公益捐款",
        returnUrl: `${appUrl}/payment/callback`,
      });

      if (!paymentData.success) {
         return { success: false, error: "初始化金流服務失敗：" + paymentData.error };
      }
    }

    // 4. 回傳建立成功的捐款 ID 與金流資料
    return { success: true, donationId: donation.id, paymentData };
  } catch (error) {
    console.error("Server Action 例外錯誤:", error);
    return { success: false, error: "系統發生非預期錯誤" };
  }
}
