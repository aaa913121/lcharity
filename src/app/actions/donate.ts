"use server";

import { createClient } from "@/utils/supabase/server";
import { randomUUID } from "crypto";

export async function processDonation(payload: any) {
  try {
    const supabase = await createClient();

    // 1. Get current logged in user (if any)
    const { data: { session } } = await supabase.auth.getSession();
    const authId = session?.user?.id || null;

    let donorId = null;

    // 2. Handle Donor Record
    // Find existing donor by auth_id or email
    if (authId) {
      const { data: existingDonor } = await supabase
        .from("donors")
        .select("id")
        .eq("auth_id", authId)
        .single();
      
      if (existingDonor) {
        donorId = existingDonor.id;
        // Optionally update donor info here if it changed
      }
    } else if (payload.email) {
      const { data: existingDonor } = await supabase
        .from("donors")
        .select("id")
        .eq("email", payload.email)
        .single();
      
      if (existingDonor) {
        donorId = existingDonor.id;
      }
    }

    // If no donor found, create a new one
    if (!donorId) {
      const { data: newDonor, error: donorError } = await supabase
        .from("donors")
        .insert({
          auth_id: authId,
          identity_type: payload.identityType,
          name: payload.name,
          tax_id: payload.taxId || null,
          phone: payload.phone,
          email: payload.email,
          address: payload.address || null,
        })
        .select("id")
        .single();

      if (donorError) {
        console.error("Error creating donor:", donorError);
        return { success: false, error: "無法建立捐贈者紀錄" };
      }
      donorId = newDonor.id;
    }

    // 3. Create Donation Record
    // Generate a unique transaction ID for the payment gateway
    const transactionId = `TXN-${Date.now()}-${randomUUID().slice(0, 8)}`;

    const { data: donation, error: donationError } = await supabase
      .from("donations")
      .insert({
        donor_id: donorId,
        campaign_id: payload.campaignId || null, // null if general donation
        amount: payload.amount,
        payment_method: payload.paymentMethod,
        status: payload.paymentMethod === "OFFLINE_TRANSFER" ? "PENDING" : "SUCCESS", // Mock: auto-success for digital payments for now
        transaction_id: transactionId,
        recurring: payload.recurring,
      })
      .select("id")
      .single();

    if (donationError) {
      console.error("Error creating donation:", donationError);
      return { success: false, error: "無法建立捐款紀錄" };
    }

    // 4. Handle Mock Payment Gateway (if necessary)
    // Normally here we would call NewebPay/ECPay API to get a payment form HTML
    // and return it so the frontend can redirect the user.
    // For this prototype, we will just return success.

    return { 
      success: true, 
      donationId: donation.id,
      transactionId: transactionId,
    };
  } catch (error: any) {
    console.error("Unexpected error in processDonation:", error);
    return { success: false, error: error.message || "系統發生未預期的錯誤" };
  }
}
