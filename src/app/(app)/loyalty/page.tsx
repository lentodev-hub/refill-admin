"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Gift, Star, Trophy, User, Award } from "lucide-react";
import { loyaltyData, analyticsData, users } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AddRewardDialog } from "./components/add-reward-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import {
  getLoyaltyStats,
  getLoyaltyUsers,
  type LoyaltyStats,
  type LoyaltyUser,
} from "@/lib/api/loyalty";

export default function LoyaltyPage() {
  const { token } = useAuth();
  const { toast } = useToast();
  const [loyaltyStats, setLoyaltyStats] = useState<LoyaltyStats>({
    totalPoints: 0,
    pointsRedeemed: 0,
    topCustomer: {
      id: "",
      name: "",
      points: 0,
      email: "",
      phone: "",
    },
  });
  const [loyaltyUsers, setLoyaltyUsers] = useState<LoyaltyUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLoyaltyData = async () => {

      try {
        setLoading(true);
        const [statsResponse, usersResponse] = await Promise.all([
          getLoyaltyStats(),
          getLoyaltyUsers(),
        ]);

        if (statsResponse.success) {
          setLoyaltyStats(statsResponse.data);
        }

        if (usersResponse.success) {
          setLoyaltyUsers(usersResponse.data);
        }
      } catch (error) {
        console.error("Failed to fetch loyalty data:", error);
        toast({
          title: "Error",
          description: "Failed to load loyalty data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLoyaltyData();
  }, [token, toast]);

  const formatPoints = (points: number) => {
    return points.toLocaleString();
  };

  const getTierBadge = (points: number) => {
    if (points >= 10000)
      return { label: "Platinum", variant: "default" as const };
    if (points >= 5000) return { label: "Gold", variant: "secondary" as const };
    if (points >= 1000) return { label: "Silver", variant: "outline" as const };
    return { label: "Bronze", variant: "outline" as const };
  };

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Loyalty & Rewards</h1>
        <AddRewardDialog />
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Points Issued
            </CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                formatPoints(loyaltyStats.totalPoints)
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all customers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Points Redeemed
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                formatPoints(loyaltyStats.pointsRedeemed)
              )}
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Link
          href={
            loyaltyStats.topCustomer.id
              ? `/users/${loyaltyStats.topCustomer.id}`
              : "/users"
          }
        >
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Top Customer
              </CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? (
                  <div className="animate-pulse bg-muted h-8 w-32 rounded"></div>
                ) : (
                  loyaltyStats.topCustomer.name || "No top customer"
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {loading ? (
                  <div className="animate-pulse bg-muted h-4 w-20 rounded"></div>
                ) : loyaltyStats.topCustomer.points ? (
                  `${formatPoints(loyaltyStats.topCustomer.points)} points`
                ) : (
                  "No points"
                )}
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Users Loyalty Points Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Loyalty Points</CardTitle>
          <CardDescription>
            View and manage customer loyalty points and tiers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead className="text-center">Loyalty Points</TableHead>
                <TableHead className="text-center">Tier</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="animate-pulse bg-muted h-10 w-10 rounded-full"></div>
                        <div className="space-y-2">
                          <div className="animate-pulse bg-muted h-4 w-24 rounded"></div>
                          <div className="animate-pulse bg-muted h-3 w-16 rounded"></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2">
                        <div className="animate-pulse bg-muted h-4 w-32 rounded"></div>
                        <div className="animate-pulse bg-muted h-3 w-24 rounded"></div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="animate-pulse bg-muted h-6 w-16 rounded mx-auto"></div>
                    </TableCell>
                    <TableCell>
                      <div className="animate-pulse bg-muted h-6 w-20 rounded mx-auto"></div>
                    </TableCell>
                    <TableCell>
                      <div className="animate-pulse bg-muted h-9 w-20 rounded ml-auto"></div>
                    </TableCell>
                  </TableRow>
                ))
              ) : loyaltyUsers.length > 0 ? (
                loyaltyUsers.map((user) => {
                  const tier = getTierBadge(user.loyaltyPoints);
                  return (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">
                              ID: {user.id.slice(-8)}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">{user.email}</div>
                          <div className="text-sm text-muted-foreground">
                            {user.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="font-semibold text-lg">
                          {formatPoints(user.loyaltyPoints)}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={tier.variant}>{tier.label}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href={`/users/${user.id}`}>
                          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                            View Profile
                          </button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No customers found with loyalty points
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
