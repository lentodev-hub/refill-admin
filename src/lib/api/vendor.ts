// lib/api/vendors.ts
import { VendorApplication } from "@/types/vendor";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getVendorApplications(
  token: string,
  status?: string
): Promise<VendorApplication[]> {
  const url = status
    ? `${API_BASE_URL}/vendors/applications?status=${status}`
    : `${API_BASE_URL}/vendors/applications`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch vendor applications");
  }

  return response.json();
}

export async function updateVendorApplication(
  token: string,
  applicationId: string,
  status: "approved" | "rejected",
  adminNotes?: string
): Promise<any> {
  const response = await fetch(
    `${API_BASE_URL}/vendors/applications/${applicationId}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status, adminNotes }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update vendor application");
  }

  return response.json();
}

// lib/api/vendor.ts
export async function getVendorApplicationDetails(
  token: string,
  applicationId: string
): Promise<any> {
  const response = await fetch(
    `${API_BASE_URL}/vendors/applications/${applicationId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch vendor application details");
  }

  const data = await response.json();
  
  // Handle array response
  if (Array.isArray(data)) {
    return data[0]; // Return the first item
  }
  
  return data; // Return as is if it's already an object
}