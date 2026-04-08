export interface PaymentRequest {
  donationId: string;
  amount: number;
  productName: string;
  returnUrl: string;
  clientIp?: string;
}

export interface PaymentResponse {
  success: boolean;
  paymentUrl?: string; // URL to redirect the user to
  formHtml?: string;   // HTML form to auto-submit (used by ECPay/NewebPay)
  transactionId?: string;
  error?: string;
}

export interface WebhookResult {
  success: boolean;
  donationId: string;
  transactionId: string;
  amount: number;
  status: "SUCCESS" | "FAILED";
  message?: string;
}

export interface PaymentProvider {
  /**
   * Initializes the payment process and returns the URL or HTML form for redirection.
   */
  createPayment(request: PaymentRequest): Promise<PaymentResponse>;

  /**
   * Parses and validates the webhook payload from the payment gateway.
   */
  handleWebhook(payload: any): Promise<WebhookResult>;
}
