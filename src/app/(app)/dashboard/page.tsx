// app/dashboard/page.tsx
"use client";

import Link from "next/link";
import { DollarSign, Users, UserPlus, ShoppingBag, Store } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OverviewChart } from "./components/overview-chart";
import { RevenueChart } from "./components/revenue-chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getDashboardStats } from "@/lib/api/dashboard";
import { useAuth } from "@/lib/contexts/auth-context";

interface Vendor {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  rating: number;
  orders: number;
  revenue: number;
}

interface DashboardData {
  financialData: {
    monthlyRevenue: number;
    monthlyCommissions: number;
    revenueChange: number;
  };
  usersData: {
    totalUsers: number;
    totalVendors: number;
    newUsers: number;
    activeCustomers: number;
  };
  revenueChartData: Array<{
    month: string;
    revenue: number;
  }>;
  overviewChartData: Array<{
    name: string;
    value: number;
    count: number;
  }>;
  topVendors: Vendor[];
  vendorStats: {
    total: number;
    approved: number;
  };
}

function TopVendorsTableRow({ vendor }: { vendor: Vendor }) {
  const router = useRouter();

  return (
    <TableRow
      key={vendor.id}
      className="hover:bg-muted/50 cursor-pointer"
      onClick={() => router.push(`/vendors/${vendor.id}`)}
    >
      <TableCell>
        <div className="font-medium">{vendor.name}</div>
        <div className="text-sm text-muted-foreground">
          {vendor.businessName}
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-right">
        {vendor.orders}
      </TableCell>
      <TableCell className="text-right">
        KSh {vendor.revenue.toLocaleString()}
      </TableCell>
      <TableCell className="hidden sm:table-cell text-right">
        {vendor.rating.toFixed(1)}
      </TableCell>
    </TableRow>
  );
}

export default function DashboardPage() {
  const { token } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) {
        setError("No authentication token found");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getDashboardStats(token);
        // console.log(data)
        setDashboardData(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch dashboard data"
        );
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  if (loading) {
    return (
      <div className="flex-1 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-4 bg-muted rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 w-32 bg-muted rounded animate-pulse mb-2"></div>
                <div className="h-4 w-20 bg-muted rounded animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-7">
          <Card className="col-span-full lg:col-span-4">
            <CardHeader>
              <div className="h-6 w-32 bg-muted rounded animate-pulse"></div>
            </CardHeader>
            <CardContent className="h-[350px] flex items-center justify-center">
              <div className="text-muted-foreground">Loading chart...</div>
            </CardContent>
          </Card>
          <Card className="col-span-full lg:col-span-3">
            <CardHeader>
              <div className="h-6 w-32 bg-muted rounded animate-pulse"></div>
            </CardHeader>
            <CardContent className="h-[350px] flex items-center justify-center">
              <div className="text-muted-foreground">Loading chart...</div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Error Loading Dashboard</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4 rounded-md"
            >
              Retry
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-muted-foreground">No data available</div>
      </div>
    );
  }

  const {
    financialData,
    usersData,
    revenueChartData,
    overviewChartData,
    topVendors,
    vendorStats,
  } = dashboardData;

  return (
    <div className="flex-1 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/finance">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                KSh {financialData.monthlyRevenue?.toLocaleString()}
              </div>
              <p
                className={`text-xs ${
                  financialData.revenueChange >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {financialData.revenueChange >= 0 ? "+" : ""}
                {financialData.revenueChange}% from last month
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/finance">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Commissions</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                KSh {financialData.monthlyCommissions?.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Real-time commission tracking
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/users">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Users</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                +{usersData.newUsers?.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                In the last 30 days
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/users">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Customers
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {usersData.activeCustomers?.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Made an order this month
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="col-span-full lg:col-span-4">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <RevenueChart data={revenueChartData} />
          </CardContent>
        </Card>
        <Card className="col-span-full lg:col-span-3">
          <CardHeader>
            <CardTitle>Order Overview</CardTitle>
            <CardDescription>Gas vs Water orders this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <OverviewChart data={overviewChartData} />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="col-span-full lg:col-span-4">
          <CardHeader>
            <CardTitle>Top Vendors</CardTitle>
            <CardDescription>
              Our top performing vendors this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {topVendors.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead className="hidden md:table-cell text-right">
                      Orders
                    </TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                    <TableHead className="hidden sm:table-cell text-right">
                      Rating
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topVendors.map((vendor) => (
                    <TopVendorsTableRow key={vendor.id} vendor={vendor} />
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No vendor data available
              </div>
            )}
          </CardContent>
        </Card>
        <div className="col-span-full lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/users">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Users
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {usersData.totalUsers.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  All user accounts
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/vendors">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Vendors
                </CardTitle>
                <Store className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {usersData.totalVendors.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">
                    {vendorStats.approved} approved
                  </span>
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
