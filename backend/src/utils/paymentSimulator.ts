import { v4 as uuidv4 } from 'uuid';

export interface PaymentResult {
  approved: boolean;
  transactionId: string;
  message: string;
}

export async function simulatePayment(cardLastFour: string): Promise<PaymentResult> {
  // Simulate processing delay (1-3 seconds)
  const delay = Math.floor(Math.random() * 2000) + 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // 90% approval rate
  const approved = Math.random() < 0.9;
  const transactionId = uuidv4();

  return {
    approved,
    transactionId,
    message: approved
      ? `Payment approved for card ending in ${cardLastFour}`
      : `Payment declined for card ending in ${cardLastFour}. Please try again.`,
  };
}
