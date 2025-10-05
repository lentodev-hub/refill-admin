
"use server";

import { reassignOrder } from "@/ai/flows/reassign-order-flow";

export async function cancelAndReassignOrder(orderId: string) {
  // In a real app, you'd fetch order details from a database
  console.log(`Received request to reassign order: ${orderId}`);
  
  // For now, we'll just pass the ID to the flow.
  // The flow will contain the logic to find the original order,
  // find a new vendor, and update the order.
  const result = await reassignOrder({ orderId });

  return result;
}
