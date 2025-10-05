// types/vendor.ts
export interface VendorApplication {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
  };
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  businessAddress: string;
  businessType: string;
  description: string;
  experience: string;
  hasLicense: boolean;
  licenseNumber?: string;
  bankAccount: string;
  idNumber: string;
  businessImages: string[];
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  reviewedAt?: string;
  adminNotes?: string;
  latitude?: number;
  longitude?: number;
}
