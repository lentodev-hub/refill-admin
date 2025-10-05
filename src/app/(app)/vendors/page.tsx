"use client";

import {
  MoreHorizontal,
  PlusCircle,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  RefreshCw,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  getVendorApplications,
  updateVendorApplication,
} from "@/lib/api/vendor";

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
}

type VendorStatus = "approved" | "pending" | "rejected";

const statusVariantMap: {
  [key in VendorStatus]: "default" | "secondary" | "destructive";
} = {
  approved: "default",
  pending: "secondary",
  rejected: "destructive",
};

const statusRowVariant: { [key in VendorStatus]?: string } = {
  rejected: "bg-red-500/10 hover:bg-red-500/20 text-muted-foreground",
};

export default function VendorsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [applications, setApplications] = useState<VendorApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Get admin token (you might want to use a proper auth context)
  const getAdminToken = () => {
    // Replace this with your actual token retrieval logic
    return localStorage.getItem("adminToken") || "";
  };

  const fetchApplications = async () => {
    try {
      setIsLoading(true);
      const token = getAdminToken();
      const data = await getVendorApplications(token);
      setApplications(data);
    } catch (error) {
      console.error("Error fetching applications:", error);
      toast({
        title: "Error",
        description: "Failed to fetch vendor applications",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (
    applicationId: string,
    newStatus: "approved" | "rejected",
    adminNotes?: string
  ) => {
    try {
      setUpdatingId(applicationId);
      const token = getAdminToken();
      await updateVendorApplication(
        token,
        applicationId,
        newStatus,
        adminNotes
      );

      // Update local state
      setApplications((current) =>
        current.map((app) =>
          app._id === applicationId
            ? {
                ...app,
                status: newStatus,
                reviewedAt: new Date().toISOString(),
              }
            : app
        )
      );

      const application = applications.find((app) => app._id === applicationId);
      toast({
        title: `Application ${
          newStatus === "approved" ? "Approved" : "Rejected"
        }`,
        description: `${application?.businessName}'s application has been ${newStatus}.`,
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
      setUpdatingId(null);
    }
  };

  const handleApprove = (applicationId: string) => {
    handleStatusChange(applicationId, "approved");
  };

  const handleReject = (applicationId: string) => {
    // You could open a modal here to get admin notes for rejection
    const adminNotes = prompt("Please provide a reason for rejection:");
    if (adminNotes !== null) {
      handleStatusChange(applicationId, "rejected", adminNotes);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex justify-center items-center h-32">
          <RefreshCw className="h-6 w-6 animate-spin" />
          <span className="ml-2">Loading vendor applications...</span>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Vendor Applications</CardTitle>
            <CardDescription>
              Review and manage vendor applications
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={fetchApplications}
              disabled={isLoading}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
            </Button>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Vendor
              </span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Business</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Business Type</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-muted-foreground"
                >
                  No vendor applications found
                </TableCell>
              </TableRow>
            ) : (
              applications.map((application) => (
                <TableRow
                  key={application._id}
                  className={
                    statusRowVariant[application.status as VendorStatus]
                  }
                >
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {application.businessName}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {application.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div>{application.ownerName}</div>
                      <div className="text-sm text-muted-foreground">
                        {application.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{application.businessType}</TableCell>
                  <TableCell>{formatDate(application.submittedAt)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        statusVariantMap[application.status as VendorStatus]
                      }
                    >
                      {application.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                          disabled={updatingId === application._id}
                        >
                          {updatingId === application._id ? (
                            <RefreshCw className="h-4 w-4 animate-spin" />
                          ) : (
                            <MoreHorizontal className="h-4 w-4" />
                          )}
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        {application.status === "pending" && (
                          <>
                            <DropdownMenuItem
                              onSelect={() => handleApprove(application._id)}
                            >
                              <ShieldCheck className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => handleReject(application._id)}
                            >
                              <ShieldX className="mr-2 h-4 w-4" />
                              Reject
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                          </>
                        )}
                        <DropdownMenuItem
                          onSelect={() =>
                            router.push(`/vendors/${application._id}`)
                          }
                        >
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() =>
                            router.push(
                              `/admin/vendors/${application._id}/contact`
                            )
                          }
                        >
                          Contact Vendor
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
