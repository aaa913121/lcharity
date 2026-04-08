import { NextResponse } from "next/server";
import { processDonation } from "@/app/actions/donate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Server action contains the core logic for DB insertion and payment initialization
    const result = await processDonation(body);
    
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json(result, { status: 200 });

  } catch (error: any) {
    console.error("Donation API Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
