
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Download, CreditCard, DollarSign, Users, Eye, Mail, Phone, Banknote } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { financialData, vendors, type Vendor, type Refund, users } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { getWithdrawalStats } from "@/lib/api/withdrawals";
import { useAuth } from "@/lib/contexts/auth-context";


export default function FinancePage() {
    const router = useRouter();
    const { toast } = useToast();
    const { user, token } = useAuth();
    const [withdrawalStats, setWithdrawalStats] = useState({
      pendingWithdrawals: 0,
      totalWithdrawals: 0,
      totalAmount: 0,
      pendingAmount: 0,
    });
    const [loadingStats, setLoadingStats] = useState(false);
  const initialPendingSettlements = vendors.filter(v => v.status === 'approved' && v.revenue > 0).slice(0, 3);
  
  const [settlements, setSettlements] = useState(initialPendingSettlements.map(v => ({...v, settled: false})));

  const handleSettle = (vendorId: string) => {
    setSettlements(currentSettlements => 
        currentSettlements.map(s => 
            s.id === vendorId ? { ...s, settled: true } : s
        )
    );
    toast({
      title: "Settlement Paid",
      description: "The vendor's settlement has been marked as paid.",
    });
  };

    useEffect(() => {
      const fetchWithdrawalStats = async () => {
        if (!token) return;

        try {
          const response = await getWithdrawalStats(token);
          if (response.success) {
            setWithdrawalStats(response.data);
          }
        } catch (error) {
          console.error("Failed to fetch withdrawal stats:", error);
        } finally {
          setLoadingStats(false);
        }
      };

      fetchWithdrawalStats();
    }, [token]);

  const recentRefunds: Refund[] = financialData.recentRefunds;

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">
          Financial Management
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Reports
          </Button>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Transaction
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Platform Wallet Balance
            </CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              KSh {financialData.platformWallet.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Total funds held in the platform.
            </p>
          </CardContent>
        </Card>
        <Link href="#vendor-settlements">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Settlements
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                KSh {financialData.pendingSettlements.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Total amount to be paid out to vendors.
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/reports">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Commissions
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                KSh {financialData.monthlyCommissions.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Commissions earned this month.
              </p>
            </CardContent>
          </Card>
        </Link>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Withdrawals
            </CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loadingStats ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                `KSh ${withdrawalStats.pendingAmount.toLocaleString()}`
              )}
            </div>
            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-muted-foreground">
                {loadingStats ? (
                  <div className="animate-pulse bg-muted h-4 w-32 rounded"></div>
                ) : (
                  `${withdrawalStats.pendingWithdrawals} pending requests`
                )}
              </p>
              <Link href="/finance/withdrawals">
                <Button size="sm" variant="secondary">
                  View Withdrawals
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card id="vendor-settlements">
          <CardHeader>
            <CardTitle>Vendor Settlements</CardTitle>
            <CardDescription>
              Review and process vendor payment settlements.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {settlements.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell className="font-medium">{vendor.name}</TableCell>
                    <TableCell className="text-right">
                      KSh {vendor.revenue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center space-x-2">
                      <Link href={`/vendors/${vendor.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link href={`tel:${vendor.phone}`}>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link href={`/vendors/${vendor.id}/contact`}>
                        <Button size="sm" variant="outline">
                          <Mail className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant={vendor.settled ? "secondary" : "default"}
                        onClick={() => handleSettle(vendor.id)}
                        disabled={vendor.settled}
                      >
                        {vendor.settled ? "Settled" : "Settle"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Refund Management</CardTitle>
            <CardDescription>
              Manage and process customer refund requests.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentRefunds.map((refund) => {
                  const user = users.find((u) => u.name === refund.user);
                  return (
                    <TableRow key={refund.id}>
                      <TableCell>
                        <div>{refund.user}</div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {refund.orderId}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            refund.status === "Completed" ||
                            refund.status === "Approved"
                              ? "default"
                              : refund.status === "Declined"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {refund.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        {user && (
                          <>
                            <Link href={`tel:${user.phone}`}>
                              <Button
                                size="icon"
                                variant="outline"
                                className="h-8 w-8"
                              >
                                <Phone className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Link href={`/users/${user.id}/contact`}>
                              <Button
                                size="icon"
                                variant="outline"
                                className="h-8 w-8"
                              >
                                <Mail className="h-4 w-4" />
                              </Button>
                            </Link>
                          </>
                        )}
                        {refund.status === "Pending" && (
                          <Button
                            size="sm"
                            onClick={() =>
                              router.push(`/finance/refunds/${refund.id}`)
                            }
                          >
                            Process
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
