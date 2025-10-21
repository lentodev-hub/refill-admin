// lib/api/loyalty.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface LoyaltyUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  currentTier: string;
  avatar?: string;
  joinedAt: string;
}

export interface LoyaltyStats {
  totalPoints: number;
  pointsRedeemed: number;
  topCustomer: {
    id: string;
    name: string;
    points: number;
    email: string;
    phone: string;
  };
}

export interface LoyaltyResponse {
  success: boolean;
  data: LoyaltyStats;
  message?: string;
}

export interface LoyaltyUsersResponse {
  success: boolean;
  data: LoyaltyUser[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Get loyalty statistics
 */
export async function getLoyaltyStats(token: string): Promise<LoyaltyResponse> {
  const response = await fetch(`${API_BASE_URL}/loyalty/stats`);

  if (!response.ok) {
    throw new Error("Failed to fetch loyalty stats");
  }

  return response.json();
}

/**
 * Get users with loyalty points
 */
export async function getLoyaltyUsers(
  token: string,
  page: number = 1,
  limit: number = 50
): Promise<LoyaltyUsersResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  const response = await fetch(`${API_BASE_URL}/loyalty/users?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch loyalty users");
  }

  return response.json();
}

/**
 * Update user loyalty points
 */
export async function updateLoyaltyPoints(
  token: string,
  userId: string,
  points: number,
  action: 'add' | 'subtract' | 'set',
  reason: string
): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/loyalty/users/${userId}/points`, {
    method: "PUT",
    body: JSON.stringify({ points, action, reason }),
  });

  if (!response.ok) {
    throw new Error("Failed to update loyalty points");
  }

  return response.json();
}