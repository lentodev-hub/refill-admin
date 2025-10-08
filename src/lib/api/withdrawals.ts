// lib/api/withdrawals.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Withdrawal {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
  };
  amount: number;
  fee: number;
  totalAmount: number;
  destination: string;
  type: "instant" | "scheduled";
  status:
    | "pending"
    | "approved"
    | "processing"
    | "completed"
    | "failed"
    | "cancelled";
  paystackReference?: string;
  paystackTransferCode?: string;
  scheduledFor?: string;
  processedAt?: string;
  approvedBy?: {
    _id: string;
    name: string;
    email: string;
  };
  approvedAt?: string;
  failureReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WithdrawalsResponse {
  success: boolean;
  data: Withdrawal[];
  pagination: {
    page: number;
    pages: number;
    total: number;
  };
}

// lib/api/withdrawals.ts
export async function getWithdrawals(
  token: string,
  status?: string,
  page: number = 1,
  limit: number = 50
): Promise<WithdrawalsResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString()
  });
  
  if (status && status !== 'all') {
    params.append('status', status);
  }

  const url = `${API_BASE_URL}/withdrawals/admin/withdrawals?${params}`;
  console.log('Fetching withdrawals from:', url);

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response:', errorText);
      throw new Error(`Failed to fetch withdrawals: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Response data:', data);
    
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
}

export async function approveWithdrawal(
  token: string,
  withdrawalId: string
): Promise<{ success: boolean; message: string; data?: Withdrawal }> {
  const response = await fetch(
    `${API_BASE_URL}/withdrawals/admin/withdrawals/approve/${withdrawalId}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to approve withdrawal");
  }

  return response.json();
}

export async function processScheduledWithdrawals(
  token: string
): Promise<{ success: boolean; message: string; processed: number }> {
  const response = await fetch(
    `${API_BASE_URL}/withdrawals/admin/withdrawals/process-scheduled`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to process scheduled withdrawals");
  }

  return response.json();
}

export async function getWithdrawalStats(token: string): Promise<{
  success: boolean;
  data: {
    pendingWithdrawals: number;
    totalWithdrawals: number;
    totalAmount: number;
    pendingAmount: number;
  };
}> {
  const response = await fetch(
    `${API_BASE_URL}/withdrawals/admin/withdrawals/stats`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch withdrawal stats");
  }

  return response.json();
}
