// lib/api/finance.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface FinanceStats {
  totalPayments: number;
  totalCommissions: number;
  pendingWithdrawals: number;
  successfulWithdrawals: number;
  payments: Payment[];
  withdrawals: Withdrawal[];
}

export interface Payment {
  id: string;
  user: string;
  amount: number;
  type: string;
  status: "pending" | "completed" | "failed" | "refunded";
  createdAt: string;
  orderId?: string;
  reference?: string;
  method: "card" | "mpesa" | "wallet" | "cash";
}

export interface Withdrawal {
  id: string;
  user: string;
  amount: number;
  status: "pending" | "approved" | "completed" | "rejected";
  method: "bank" | "mpesa" | "wallet";
  createdAt: string;
  processedAt?: string;
  reference?: string;
}

export interface FinanceResponse {
  success: boolean;
  data: FinanceStats;
  message?: string;
}

export interface PaymentsResponse {
  payments: Payment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface WithdrawalsResponse {
  withdrawals: Withdrawal[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// lib/api/finance.ts
/**
 * Get finance statistics and data
 */
export async function getFinanceStats(): Promise<FinanceResponse> {
    try {

        const response = await fetch(`${API_BASE_URL}/finance/stats`);

    console.log('Finance stats response status:', response.status);
    console.log('Finance stats response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Finance stats error response:', errorText);
      throw new Error(`Failed to fetch finance stats: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Finance stats data:', data);
    return data;
  } catch (error) {
    console.error('Finance stats fetch error:', error);
    throw error;
  }
}

/**
 * Get paginated payments list
 */
export async function getPayments(
  token: string,
  status?: string,
  page: number = 1,
  limit: number = 50
): Promise<PaymentsResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...(status && status !== "all" && { status }),
  });

  const response = await fetch(`${API_BASE_URL}/finance/payments?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch payments");
  }

  return response.json();
}

/**
 * Get paginated withdrawals list
 */
export async function getWithdrawals(
  token: string,
  status?: string,
  page: number = 1,
  limit: number = 50
): Promise<WithdrawalsResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...(status && status !== "all" && { status }),
  });

  const response = await fetch(
    `${API_BASE_URL}/finance/withdrawals?${params}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch withdrawals");
  }

  return response.json();
}

/**
 * Get payment details by ID
 */
export async function getPaymentDetails(
  token: string,
  paymentId: string
): Promise<Payment> {
  const response = await fetch(
    `${API_BASE_URL}/finance/payments/${paymentId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch payment details");
  }

  return response.json();
}

/**
 * Get withdrawal details by ID
 */
export async function getWithdrawalDetails(
  token: string,
  withdrawalId: string
): Promise<Withdrawal> {
  const response = await fetch(
    `${API_BASE_URL}/finance/withdrawals/${withdrawalId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch withdrawal details");
  }

  return response.json();
}

/**
 * Update withdrawal status
 */
export async function updateWithdrawalStatus(
  token: string,
  withdrawalId: string,
  status: Withdrawal["status"],
  notes?: string
): Promise<any> {
  const response = await fetch(
    `${API_BASE_URL}/finance/withdrawals/${withdrawalId}/status`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status, notes }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update withdrawal status");
  }

  return response.json();
}

/**
 * Process refund for a payment
 */
export async function processRefund(
  token: string,
  paymentId: string,
  amount: number,
  reason: string
): Promise<any> {
  const response = await fetch(
    `${API_BASE_URL}/finance/payments/${paymentId}/refund`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, reason }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to process refund");
  }

  return response.json();
}

/**
 * Export financial reports
 */
export async function exportFinancialReports(
  token: string,
  reportType: "payments" | "withdrawals" | "commissions",
  startDate?: string,
  endDate?: string,
  format: "csv" | "excel" = "csv"
): Promise<Blob> {
  const params = new URLSearchParams({
    reportType,
    format,
    ...(startDate && { startDate }),
    ...(endDate && { endDate }),
  });

  const response = await fetch(
    `${API_BASE_URL}/finance/reports/export?${params}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to export financial reports");
  }

  return response.blob();
}
