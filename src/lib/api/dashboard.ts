// lib/api/dashboard.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface DashboardStats {
  financialData: {
    monthlyRevenue: number;
    monthlyCommissions: number;
    revenueChange: number;
  };
  usersData: {
    totalUsers: number;
    totalVendors: number;
    newUsers: number;
    activeCustomers: number;
  };
  revenueChartData: Array<{
    month: string;
    revenue: number;
  }>;
  overviewChartData: Array<{
    name: string;
    value: number;
    count: number;
  }>;
  topVendors: Array<{
    id: string;
    name: string;
    businessName: string;
    phone: string;
    rating: number;
    orders: number;
    revenue: number;
  }>;
  vendorStats: {
    total: number;
    approved: number;
  };
}

export async function getDashboardStats(
  token: string
): Promise<DashboardStats> {
  const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard stats");
  }

  return response.json();
}
