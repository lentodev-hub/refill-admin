// lib/api/orders.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Order {
  id: string;
  userId: string;
  vendorId: string;
  items: OrderItem[];
  deliveryAddress: DeliveryAddress;
  deliverySchedule: DeliverySchedule;
  payment: Payment;
  status:
    | "pending"
    | "confirmed"
    | "in-transit"
    | "delivered"
    | "arrived"
    | "cancelled";
  createdAt: string;
  updatedAt: string;
  estimatedDeliveryTime?: string;
  deliveryPersonId?: string;
  deliveryPersonName?: string;
  deliveryPersonPhone?: string;
  notes?: string;
  recipient?: Recipient;
  isGift: boolean;
  voucher?: Voucher;
  pointsUsed: number;
  walletAmountUsed: number;
  useLoanForRemaining: boolean;
  commission: number;
  totalAmount: number;
  vendor?: Vendor;
  user?: User;
  statusUpdates: StatusUpdates;
}

export interface OrderItem {
  product: {
    id: string;
    name: string;
    type: "gas" | "water";
    description: string;
    price: number;
    image: string;
  };
  size: {
    id: string;
    name: string;
    volume: string;
    price: number;
  };
  quantity: number;
  subtotal: number;
}

export interface DeliveryAddress {
  label: string;
  address: string;
  details?: string;
  latitude: number;
  longitude: number;
}

export interface DeliverySchedule {
  type: "asap" | "scheduled";
  date?: string;
  timeSlot?: string;
}

export interface Payment {
  method: "card" | "mpesa" | "cash" | "wallet" | "credit";
  status: "pending" | "completed" | "failed";
  amount: number;
  reference?: string;
}

export interface Recipient {
  name: string;
  phone: string;
  relationship?: string;
  notes?: string;
}

export interface Voucher {
  code: string;
  discount: number;
}

export interface Vendor {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  rating: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface StatusUpdates {
  pending?: string;
  confirmed?: string;
  "in-transit"?: string;
  delivered?: string;
  cancelled?: string;
}

export interface OrdersResponse {
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function getOrders(
  token: string,
  status?: string,
  page: number = 1,
  limit: number = 50
): Promise<OrdersResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...(status && status !== "all" && { status }),
  });

  const response = await fetch(`${API_BASE_URL}/admin/orders?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  return response.json();
}

export async function getOrderDetails(
  token: string,
  orderId: string
): Promise<Order> {
  const response = await fetch(`${API_BASE_URL}/admin/orders/${orderId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch order details");
  }

  return response.json();
}

export async function updateOrderStatus(
  token: string,
  orderId: string,
  status: Order["status"],
  deliveryPersonId?: string,
  estimatedDeliveryTime?: string
): Promise<any> {
  const response = await fetch(
    `${API_BASE_URL}/admin/orders/${orderId}/status`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status, deliveryPersonId, estimatedDeliveryTime }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update order status");
  }

  return response.json();
}
