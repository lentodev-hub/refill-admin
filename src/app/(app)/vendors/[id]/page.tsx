// app/admin/vendors/[id]/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import {
  getVendorApplicationDetails,
  updateVendorApplication,
} from "@/lib/api/vendor";
import {
  ShieldCheck,
  ShieldX,
  MapPin,
  Mail,
  Phone,
  FileText,
  Building,
} from "lucide-react";

interface VendorApplication {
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

const statusVariantMap: {
  [key: string]: "default" | "secondary" | "destructive";
} = {
  approved: "default",
  pending: "secondary",
  rejected: "destructive",
};

export default function VendorDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>; // Note: params is now a Promise
}) {
  const unwrappedParams = React.use(params); // Unwrap the params
   const { id } = unwrappedParams;
const { toast } = useToast();
const [application, setApplication] = useState<VendorApplication | null>(null);
const [isLoading, setIsLoading] = useState(true);
const [isUpdating, setIsUpdating] = useState(false);

  const getAdminToken = () => {
    return localStorage.getItem("adminToken") || "";
  };

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setIsLoading(true);
        const token = getAdminToken();
        const data = await getVendorApplicationDetails(token, id);
       
        
        setApplication(data);
      } catch (error) {
        console.error("Error fetching application:", error);
        toast({
          title: "Error",
          description: "Failed to fetch vendor application details",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplication();
  }, [id, toast]);

  const handleStatusChange = async (newStatus: "approved" | "rejected") => {
    if (!application) return;

    try {
      setIsUpdating(true);
      const token = getAdminToken();
      let adminNotes;

      if (newStatus === "rejected") {
        adminNotes = prompt("Please provide a reason for rejection:");
        if (adminNotes === null) return; // User cancelled
      }

      await updateVendorApplication(
        token,
        application._id,
        newStatus,
        adminNotes
      );

      setApplication((prev) =>
        prev
          ? { ...prev, status: newStatus, reviewedAt: new Date().toISOString() }
          : null
      );

      toast({
        title: `Application ${
          newStatus === "approved" ? "Approved" : "Rejected"
        }`,
        description: `${application.businessName}'s application has been ${newStatus}.`,
        variant: newStatus === "approved" ? "default" : "destructive",
      });
    } catch (error) {
      console.error("Error updating application:", error);
      toast({
        title: "Error",
        description: `Failed to ${newStatus} application`,
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex justify-center items-center h-32">
          <div>Loading vendor application...</div>
        </CardContent>
      </Card>
    );
  }

  if (!application) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Vendor Application Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested vendor application could not be found.</p>
        </CardContent>
      </Card>
    );
  }

  const vendorAvatar = PlaceHolderImages.find((p) =>
    p.id.startsWith("user-avatar-")
  );

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {vendorAvatar && (
                <Avatar className="h-16 w-16">
                  <Image
                    alt="Vendor avatar"
                    className="aspect-square rounded-full object-cover"
                    height="64"
                    src={vendorAvatar.imageUrl}
                    width="64"
                  />
                  <AvatarFallback>
                    {application.businessName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              )}
              <div className="grid gap-1">
                <CardTitle className="text-2xl">
                  {application.businessName}
                </CardTitle>
                <CardDescription>
                  Application from {application.ownerName}
                </CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              {application.status === "pending" && (
                <>
                  <Button
                    onClick={() => handleStatusChange("approved")}
                    disabled={isUpdating}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <ShieldCheck className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleStatusChange("rejected")}
                    disabled={isUpdating}
                    variant="destructive"
                  >
                    <ShieldX className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                </>
              )}
              <Badge variant={statusVariantMap[application.status]}>
                {application.status}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Separator className="my-4" />

          <div className="grid md:grid-cols-2 gap-6">
            {/* Business Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Business Information</h3>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Business Type:</span>
                  <span>{application.businessType}</span>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="font-medium">Address:</span>
                    <p className="text-sm text-muted-foreground">
                      {application.businessAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="font-medium">Description:</span>
                    <p className="text-sm text-muted-foreground">
                      {application.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="font-medium">Experience:</span>
                    <p className="text-sm text-muted-foreground">
                      {application.experience}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Legal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">
                Contact & Legal Information
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Email:</span>
                  <span>{application.email}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Phone:</span>
                  <span>{application.phone}</span>
                </div>

                <div>
                  <span className="font-medium">ID Number:</span>
                  <p className="text-sm">{application.idNumber}</p>
                </div>

                <div>
                  <span className="font-medium">Bank Account:</span>
                  <p className="text-sm">{application.bankAccount}</p>
                </div>

                <div>
                  <span className="font-medium">Business License:</span>
                  <p className="text-sm">
                    {application.hasLicense
                      ? application.licenseNumber || "Yes (number not provided)"
                      : "No"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Business Images */}
          {application.businessImages?.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Business Photos</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {application.businessImages.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden border"
                  >
                    <Image
                      src={image}
                      alt={`Business photo ${index + 1}`}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Application Meta */}
          <div className="mt-6 pt-6 border-t">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Submitted:</span>
                <p>{new Date(application.submittedAt).toLocaleDateString()}</p>
              </div>
              {application.reviewedAt && (
                <div>
                  <span className="font-medium">Reviewed:</span>
                  <p>{new Date(application.reviewedAt).toLocaleDateString()}</p>
                </div>
              )}
              {application.adminNotes && (
                <div className="col-span-2">
                  <span className="font-medium">Admin Notes:</span>
                  <p className="text-sm text-muted-foreground">
                    {application.adminNotes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
