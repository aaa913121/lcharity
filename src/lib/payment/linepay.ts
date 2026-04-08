import { PaymentProvider, PaymentRequest, PaymentResponse, WebhookResult } from "./types";

export class LinePayProvider implements PaymentProvider {
  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    console.log("Initializing Line Pay for donation:", request.donationId);
    
    // TODO: Implement actual Line Pay API call
    // Requires: LINE_PAY_CHANNEL_ID, LINE_PAY_CHANNEL_SECRET, LINE_PAY_VERSION
    
    return {
      success: true,
      paymentUrl: `https://sandbox-web-pay.line.me/web/payment/wait?transactionId=mock_${request.donationId}`,
      transactionId: `mock_${request.donationId}`
    };
  }

  async handleWebhook(payload: any): Promise<WebhookResult> {
    // TODO: Verify signature and parse payload
    return {
      success: true,
      donationId: payload.orderId,
      transactionId: payload.transactionId,
      amount: payload.amount,
      status: "SUCCESS"
    };
  }
}
