import { PaymentProvider, PaymentRequest, PaymentResponse, WebhookResult } from "./types";

export class ECPayProvider implements PaymentProvider {
  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    console.log("Initializing ECPay for donation:", request.donationId);
    
    // TODO: Implement actual ECPay SDK/API call
    // Requires generating MacValue and creating a form post
    
    const mockFormHtml = `
      <form id="ecpay-form" method="POST" action="https://payment-stage.ecpay.com.tw/Cashier/AioCheckOut/V5">
        <input type="hidden" name="MerchantID" value="2000132" />
        <input type="hidden" name="MerchantTradeNo" value="mock_${request.donationId.replace(/-/g, '').substring(0, 20)}" />
        <input type="hidden" name="TotalAmount" value="${request.amount}" />
        <input type="hidden" name="TradeDesc" value="${request.productName}" />
        <input type="hidden" name="ItemName" value="${request.productName}" />
        <input type="hidden" name="ReturnURL" value="${request.returnUrl}" />
        <input type="hidden" name="ChoosePayment" value="Credit" />
      </form>
      <script>document.getElementById('ecpay-form').submit();</script>
    `;

    return {
      success: true,
      formHtml: mockFormHtml
    };
  }

  async handleWebhook(payload: any): Promise<WebhookResult> {
    // TODO: Verify CheckMacValue
    return {
      success: true,
      donationId: payload.MerchantTradeNo, // Need mapping if truncated
      transactionId: payload.TradeNo,
      amount: parseInt(payload.TradeAmt, 10),
      status: payload.RtnCode === '1' ? "SUCCESS" : "FAILED"
    };
  }
}
