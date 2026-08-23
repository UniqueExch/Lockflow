import { generateId } from "@/lib/utils";
import { getStore } from "@/lib/store/demo-store";
import type { Payment, PaymentMethod } from "@/types";

export const paymentService = {
  list(userId?: string) {
    const payments = getStore().payments;
    return userId ? payments.filter((p) => p.userId === userId) : payments;
  },

  async charge(input: {
    userId: string;
    parcelId: string;
    amountPence: number;
    method: PaymentMethod;
    cardNumber?: string;
  }): Promise<Payment> {
    const last4 = input.cardNumber?.replace(/\s/g, "").slice(-4) ?? "4242";
    if (input.cardNumber && !/^\d{12,19}$/.test(input.cardNumber.replace(/\s/g, ""))) {
      throw new Error("Card number is invalid");
    }
    const payment: Payment = {
      id: generateId("PAY"),
      userId: input.userId,
      parcelId: input.parcelId,
      amountPence: input.amountPence,
      currency: "GBP",
      status: "COMPLETED",
      method: input.method,
      last4,
      providerRef: `demo_${generateId("STRIPE").toLowerCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    getStore().payments.unshift(payment);
    return payment;
  },
};
