// lib/api/auth.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin";
  token: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: AdminUser;
}

export interface VerifyAuthResponse {
  success: boolean;
  user: AdminUser;
}

export async function adminLogin(
  email: string,
  password: string
): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const errorData = await response
      .json()
      .catch(() => ({ message: "Login failed" }));
    throw new Error(errorData.message || "Login failed");
  }
  

  return response.json();
}

export async function verifyAuth(token: string): Promise<VerifyAuthResponse> {
  const response = await fetch(`${API_BASE_URL}/admin/verify-auth`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Authentication failed");
  }

  return response.json();
}

export async function adminLogout(): Promise<void> {
  // For JWT, logout is handled client-side by removing the token
  // If you have server-side session management, you might call a logout endpoint here
  return Promise.resolve();
}
