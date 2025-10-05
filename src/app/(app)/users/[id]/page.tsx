// app/admin/users/[id]/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { getUserDetails, User } from "@/lib/api/users";
import { Mail, Phone, MapPin, Calendar, User as UserIcon } from "lucide-react";

const roleVariantMap: {
  [key: string]: "default" | "secondary" | "outline";
} = {
  admin: "default",
  vendor: "secondary",
  client: "outline",
};

export default function UserDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const unwrappedParams = React.use(params);
  const { id } = unwrappedParams;
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const getAdminToken = () => {
    return localStorage.getItem("adminToken") || "";
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const token = getAdminToken();
        const data = await getUserDetails(token, id);
        setUser(data);
      } catch (error) {
        console.error("Error fetching user:", error);
        toast({
          title: "Error",
          description: "Failed to fetch user details",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [id, toast]);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex justify-center items-center h-32">
          <div>Loading user details...</div>
        </CardContent>
      </Card>
    );
  }

  if (!user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>User Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested user could not be found.</p>
        </CardContent>
      </Card>
    );
  }

  const userAvatar = PlaceHolderImages.find((p) =>
    p.id.startsWith("user-avatar-")
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            {userAvatar && (
              <Avatar className="h-16 w-16">
                <Image
                  alt="User avatar"
                  className="aspect-square rounded-full object-cover"
                  height="64"
                  src={userAvatar.imageUrl}
                  width="64"
                />
                <AvatarFallback>{user.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
            )}
            <div className="grid gap-1">
              <CardTitle className="text-2xl">{user.name}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Separator className="my-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Personal Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Name:</span>
                  <span>{user.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Email:</span>
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Phone:</span>
                  <span>{user.phone || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Joined:</span>
                  <span>{formatDate(user.createdAt)}</span>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Account Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="font-medium">Role:</span>
                  <div className="mt-1">
                    <Badge variant={roleVariantMap[user.role]}>
                      {user.role}
                    </Badge>
                  </div>
                </div>
                <div>
                  <span className="font-medium">Status:</span>
                  <div className="mt-1">
                    <Badge
                      variant={
                        user.status === "blocked" ? "destructive" : "default"
                      }
                    >
                      {user.status}
                    </Badge>
                    {user.flags && user.flags > 0 && (
                      <span className="text-sm text-muted-foreground ml-2">
                        ({user.flags} flags)
                      </span>
                    )}
                  </div>
                </div>
                {user.vendorDetails && (
                  <div>
                    <span className="font-medium">Business:</span>
                    <p className="text-sm mt-1">
                      {user.vendorDetails.businessName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {user.vendorDetails.businessType}
                    </p>
                  </div>
                )}
                {user.addresses && user.addresses.length > 0 && (
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <span className="font-medium">Address:</span>
                      <p className="text-sm text-muted-foreground">
                        {user.addresses[0]?.address || "No address provided"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Vendor Details (if vendor) */}
          {user.vendorDetails && (
            <div className="mt-6 pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4">Vendor Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Business Name:</span>
                  <p>{user.vendorDetails.businessName}</p>
                </div>
                <div>
                  <span className="font-medium">Business Type:</span>
                  <p>{user.vendorDetails.businessType}</p>
                </div>
                <div>
                  <span className="font-medium">Experience:</span>
                  <p>{user.vendorDetails.experience || "N/A"}</p>
                </div>
                <div>
                  <span className="font-medium">License:</span>
                  <p>
                    {user.vendorDetails.hasLicense
                      ? user.vendorDetails.licenseNumber || "Yes"
                      : "No"}
                  </p>
                </div>
                {user.vendorDetails.approvedAt && (
                  <div>
                    <span className="font-medium">Approved On:</span>
                    <p>{formatDate(user.vendorDetails.approvedAt)}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
