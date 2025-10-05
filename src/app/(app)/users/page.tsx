"use client";

import {
  MoreHorizontal,
  PlusCircle,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  RefreshCw,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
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
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { getUsers, updateUserStatus, flagUser, User } from "@/lib/api/users";

type UserRole = "client" | "vendor" | "admin";
type UserStatus = "active" | "blocked";

const roleVariantMap: {
  [key in UserRole]: "default" | "secondary" | "outline";
} = {
  admin: "default",
  vendor: "secondary",
  client: "outline",
};

const statusRowVariant: { [key in UserStatus]: string } = {
  active: "",
  blocked: "bg-red-500/10 hover:bg-red-500/20 text-muted-foreground",
};

export default function UsersPage() {
  const userAvatars = PlaceHolderImages.filter((p) =>
    p.id.startsWith("user-avatar-")
  );
  const router = useRouter();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Get admin token
  const getAdminToken = () => {
    return localStorage.getItem("adminToken") || "";
  };

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const token = getAdminToken();
      const data = await getUsers(token);
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast({
        title: "Error",
        description: "Failed to fetch users",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleFlagAccount = async (userId: string) => {
    try {
      setUpdatingId(userId);
      const token = getAdminToken();
      const response = await flagUser(token, userId);

      // Update local state
      setUsers((current) =>
        current.map((user) =>
          user._id === userId
            ? {
                ...user,
                flags: (user.flags || 0) + 1,
                status: response.user.status, // Update status if auto-blocked
              }
            : user
        )
      );

      const user = users.find((u) => u._id === userId);
      if (response.user.status === "blocked") {
        toast({
          title: "Account Auto-Blocked",
          description: `${user?.name}'s account has been automatically blocked after reaching 3 flags.`,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Account Flagged",
          description: `${user?.name}'s account has been flagged. They now have ${response.user.flags} flag(s).`,
        });
      }
    } catch (error) {
      console.error("Error flagging account:", error);
      toast({
        title: "Error",
        description: "Failed to flag account",
        variant: "destructive",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleBlockAccount = async (userId: string) => {
    try {
      setUpdatingId(userId);
      const token = getAdminToken();
      const blockReason = prompt(
        "Please provide a reason for blocking this account:"
      );
      if (blockReason === null) return; // User cancelled

      await updateUserStatus(token, userId, "blocked", blockReason);

      setUsers((current) =>
        current.map((user) =>
          user._id === userId
            ? { ...user, status: "blocked" as UserStatus }
            : user
        )
      );

      const user = users.find((u) => u._id === userId);
      toast({
        title: "Account Blocked",
        description: `${user?.name}'s account has been blocked.`,
        variant: "destructive",
      });
    } catch (error) {
      console.error("Error blocking account:", error);
      toast({
        title: "Error",
        description: "Failed to block account",
        variant: "destructive",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleUnblockAccount = async (userId: string) => {
    try {
      setUpdatingId(userId);
      const token = getAdminToken();
      await updateUserStatus(token, userId, "active");

      setUsers((current) =>
        current.map((user) =>
          user._id === userId
            ? { ...user, status: "active" as UserStatus, flags: 0 }
            : user
        )
      );

      const user = users.find((u) => u._id === userId);
      toast({
        title: "Account Unblocked",
        description: `${user?.name}'s account has been restored.`,
      });
    } catch (error) {
      console.error("Error unblocking account:", error);
      toast({
        title: "Error",
        description: "Failed to unblock account",
        variant: "destructive",
      });
    } finally {
      setUpdatingId(null);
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
          <span className="ml-2">Loading users...</span>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Users</CardTitle>
            <CardDescription>Manage all users in the system.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={fetchUsers}
              disabled={isLoading}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
            </Button>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add User
              </span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Avatar</span>
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Joined</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-muted-foreground"
                >
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              users.map((user, index) => {
                const avatar = userAvatars[index % userAvatars.length];
                return (
                  <TableRow
                    key={user._id}
                    className={statusRowVariant[user.status]}
                  >
                    <TableCell className="hidden sm:table-cell">
                      {avatar && (
                        <Image
                          alt="User avatar"
                          className="aspect-square rounded-full object-cover"
                          height="40"
                          src={avatar.imageUrl}
                          width="40"
                        />
                      )}
                    </TableCell>
                    <TableCell className="font-medium">
                      <div>{user.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {user.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={roleVariantMap[user.role]}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {user.status === "blocked" && (
                          <ShieldX className="h-5 w-5 text-red-500" />
                        )}
                        <span className="capitalize">{user.status}</span>
                        {user.flags && user.flags > 0 && (
                          <span className="text-xs text-muted-foreground">
                            ({user.flags} flags)
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {formatDate(user.createdAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                            disabled={updatingId === user._id}
                          >
                            {updatingId === user._id ? (
                              <RefreshCw className="h-4 w-4 animate-spin" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4" />
                            )}
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          {user.status === "blocked" ? (
                            <DropdownMenuItem
                              onSelect={() => handleUnblockAccount(user._id)}
                            >
                              <ShieldCheck className="mr-2 h-4 w-4" />
                              Unblock Account
                            </DropdownMenuItem>
                          ) : (
                            <>
                              <DropdownMenuItem
                                onSelect={() =>
                                  router.push(`/users/${user._id}`)
                                }
                              >
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onSelect={() =>
                                  router.push(
                                    `/users/${user._id}/contact`
                                  )
                                }
                              >
                                Contact User
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onSelect={() => handleFlagAccount(user._id)}
                              >
                                Flag Account
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive"
                                onSelect={() => handleBlockAccount(user._id)}
                              >
                                Block Account
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
