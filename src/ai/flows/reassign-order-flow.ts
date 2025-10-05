
'use server';

/**
 * @fileOverview A flow to automatically reassign a cancelled order to the nearest vendor.
 *
 * - reassignOrder - A function that handles the order reassignment logic.
 * - ReassignOrderInput - The input type for the reassignOrder function.
 * - ReassignOrderOutput - The return type for the reassignOrder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { orders, vendors, type Order } from '@/lib/data';

// Define Zod schemas for input and output
const ReassignOrderInputSchema = z.object({
  orderId: z.string().describe('The ID of the cancelled order to reassign.'),
});
type ReassignOrderInput = z.infer<typeof ReassignOrderInputSchema>;

const ReassignOrderOutputSchema = z.object({
  reassignedOrder: z.object({
    id: z.string(),
    user: z.string(),
    vendor: z.string(),
    date: z.string(),
    items: z.string(),
    amount: z.number(),
    status: z.enum(['Delivered', 'Processing', 'Shipped', 'Cancelled']),
  }),
  previousVendor: z.string(),
  newVendor: z.string(),
  reason: z.string(),
});
type ReassignOrderOutput = z.infer<typeof ReassignOrderOutputSchema>;


// The main exported function that calls the flow
export async function reassignOrder(input: ReassignOrderInput): Promise<ReassignOrderOutput> {
  return reassignOrderFlow(input);
}


const findNearestVendorTool = ai.defineTool(
    {
      name: 'findNearestVendor',
      description: 'Finds the nearest available and approved vendor to a customer\'s address.',
      inputSchema: z.object({
        customerAddress: z.string().describe("The customer's delivery address."),
        availableVendors: z.array(z.object({
            id: z.string(),
            name: z.string(),
            // In a real app, you'd have lat/lon here
        })).describe("A list of available, approved vendors.")
      }),
      outputSchema: z.object({
          id: z.string(),
          name: z.string(),
      }),
    },
    async (input) => {
        // In a real application, you would use a mapping service (e.g., Google Maps API)
        // to calculate distances and find the actual nearest vendor.
        // For this example, we will simulate this by picking a vendor randomly.
        console.log("Simulating finding the nearest vendor for address:", input.customerAddress);
        const randomIndex = Math.floor(Math.random() * input.availableVendors.length);
        const nearestVendor = input.availableVendors[randomIndex];
        console.log("Found nearest vendor:", nearestVendor.name);
        return nearestVendor;
    }
  );


const prompt = ai.definePrompt({
    name: 'reassignOrderPrompt',
    input: { schema: z.object({
        order: z.any(),
        nearestVendor: z.any(),
        previousVendorName: z.string()
    })},
    output: { schema: ReassignOrderOutputSchema },
    tools: [findNearestVendorTool],
    prompt: `
    You are an order management assistant. An order was cancelled and needs to be reassigned to the nearest available vendor.

    Original Order Details:
    - Order ID: {{{order.id}}}
    - Customer: {{{order.user}}}
    - Items: {{{order.items}}}
    - Original Vendor: {{{previousVendorName}}}

    The nearest available vendor has been identified as: {{{nearestVendor.name}}}.

    Your task is to create the output object for this reassignment.
    1.  Update the order's vendor to '{{{nearestVendor.name}}}'.
    2.  Change the order's status from 'Cancelled' to 'Processing'.
    3.  Populate the 'reassignedOrder' object with the updated order details.
    4.  Set 'previousVendor' to '{{{previousVendorName}}}'.
    5.  Set 'newVendor' to '{{{nearestVendor.name}}}'.
    6.  Set the 'reason' to "Order reassigned to the nearest available vendor after cancellation."
    `,
});


const reassignOrderFlow = ai.defineFlow(
  {
    name: 'reassignOrderFlow',
    inputSchema: ReassignOrderInputSchema,
    outputSchema: ReassignOrderOutputSchema,
  },
  async (input) => {
    // 1. Find the original order
    const order = orders.find((o) => o.id === input.orderId);
    if (!order) {
      throw new Error(`Order with ID ${input.orderId} not found.`);
    }
     if (order.status !== 'Cancelled') {
      throw new Error(`Order ${input.orderId} is not cancelled and cannot be reassigned.`);
    }

    const previousVendorName = order.vendor;

    // 2. Find available vendors (excluding the one who cancelled)
    const availableVendors = vendors.filter(v => v.status === 'approved' && v.name !== previousVendorName);
    if(availableVendors.length === 0){
        throw new Error("No other vendors are available to reassign the order to.");
    }
    
    // 3. Find the nearest vendor (simulated)
    const nearestVendor = await findNearestVendorTool({
        // In a real app, you'd get the customer address from the order/user object
        customerAddress: "123 Main St, Nairobi", 
        availableVendors: availableVendors.map(v => ({ id: v.id, name: v.name }))
    });

    // 4. Update the order in our mock database
    const updatedOrder: Order = {
      ...order,
      vendor: nearestVendor.name,
      status: 'Processing',
    };
    
    // Replace the old order with the updated one
    const orderIndex = orders.findIndex(o => o.id === input.orderId);
    if (orderIndex !== -1) {
        orders[orderIndex] = updatedOrder;
    }


    // 5. Use an LLM to generate the final structured output
    const { output } = await prompt({
        order: updatedOrder,
        nearestVendor: nearestVendor,
        previousVendorName: previousVendorName
    });

    return output!;
  }
);
