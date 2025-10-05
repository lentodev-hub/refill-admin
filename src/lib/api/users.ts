// lib/api/users.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: "client" | "vendor" | "admin";
  status: "active" | "blocked";
  flags?: number;
  createdAt: string;
  addresses?: any[];
  vendorDetails?: any;
  isBlocked?: boolean;
  blockReason?: string;
}

export async function getUsers(token: string): Promise<User[]> {
  const response = await fetch(`${API_BASE_URL}/admin/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

export async function getUserDetails(
  token: string,
  userId: string
): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user details");
  }

  return response.json();
}

export async function updateUserStatus(
  token: string,
  userId: string,
  status: "active" | "blocked",
  blockReason?: string
): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/status`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status, blockReason }),
  });

  if (!response.ok) {
    throw new Error("Failed to update user status");
  }

  return response.json();
}

export async function flagUser(token: string, userId: string): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/flag`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to flag user");
  }

  return response.json();
}
