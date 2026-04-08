import { ECPayProvider } from "./ecpay";
import { LinePayProvider } from "./linepay";
import { NewebPayProvider } from "./newebpay";
import { PaymentProvider } from "./types";

export type PaymentGatewayType = "ECPAY" | "NEWEBPAY" | "LINEPAY" | "MOCK";

export function getPaymentProvider(gateway: PaymentGatewayType): PaymentProvider {
  switch (gateway) {
    case "LINEPAY":
      return new LinePayProvider();
    case "ECPAY":
      return new ECPayProvider();
    case "NEWEBPAY":
      return new NewebPayProvider();
    default:
      // Default to ECPay for credit cards if not specified
      return new ECPayProvider();
  }
}
