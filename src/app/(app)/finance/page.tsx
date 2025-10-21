"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  Download,
  CreditCard,
  DollarSign,
  Users,
  Eye,
  Mail,
  Phone,
  Banknote,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  financialData,
  vendors,
  type Vendor,
  type Refund,
  users,
} from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { getFinanceStats } from "@/lib/api/finance";
import { useAuth } from "@/lib/contexts/auth-context";

interface FinanceStats {
  totalPayments: number;
  totalCommissions: number;
  pendingWithdrawals: number;
  successfulWithdrawals: number;
  payments: Array<{
    id: string;
    user: string;
    amount: number;
    type: string;
    status: string;
    createdAt: string;
  }>;
  withdrawals: Array<{
    id: string;
    user: string;
    amount: number;
    status: string;
    method: string;
    createdAt: string;
  }>;
}

export default function FinancePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, token } = useAuth();
  const [financeStats, setFinanceStats] = useState<FinanceStats>({
    totalPayments: 0,
    totalCommissions: 0,
    pendingWithdrawals: 0,
    successfulWithdrawals: 0,
    payments: [],
    withdrawals: [],
  });
  const [loading, setLoading] = useState(true);

  const initialPendingSettlements = vendors
    .filter((v) => v.status === "approved" && v.revenue > 0)
    .slice(0, 3);
  const [settlements, setSettlements] = useState(
    initialPendingSettlements.map((v) => ({ ...v, settled: false }))
  );

  const handleSettle = (vendorId: string) => {
    setSettlements((currentSettlements) =>
      currentSettlements.map((s) =>
        s.id === vendorId ? { ...s, settled: true } : s
      )
    );
    toast({
      title: "Settlement Paid",
      description: "The vendor's settlement has been marked as paid.",
    });
  };

  useEffect(() => {
    const fetchFinanceStats = async () => {
      try {
        setLoading(true);
        const response = await getFinanceStats();
        console.log("Finance Stats Response:", response);
        if (response.success) {
          setFinanceStats(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch finance stats:", error);
        toast({
          title: "Error",
          description: "Failed to load finance data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchFinanceStats();
  }, [token, toast]);

  const recentRefunds: Refund[] = financialData.recentRefunds;

  const formatCurrency = (amount: number) => {
    return `KSh ${amount?.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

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

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Payments
            </CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                formatCurrency(financeStats.totalPayments)
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              All successful payments processed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Commission
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                formatCurrency(financeStats.totalCommissions)
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Total commissions earned
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Withdrawals
            </CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                formatCurrency(financeStats.pendingWithdrawals)
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Withdrawal requests pending approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Successful Withdrawals
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? (
                <div className="animate-pulse bg-muted h-8 w-24 rounded"></div>
              ) : (
                formatCurrency(financeStats.successfulWithdrawals)
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Total withdrawals processed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payments and Withdrawals Tables */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
            <CardDescription>
              Latest successful payments processed in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-20 rounded"></div>
                      </TableCell>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-16 rounded"></div>
                      </TableCell>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-12 rounded ml-auto"></div>
                      </TableCell>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-16 rounded"></div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : financeStats.payments.length > 0 ? (
                  financeStats.payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">
                        {payment.user}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{payment.type}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(payment.amount)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(payment.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-8 text-muted-foreground"
                    >
                      No payments found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Successful Withdrawals */}
        <Card>
          <CardHeader>
            <CardTitle>Successful Withdrawals</CardTitle>
            <CardDescription>
              Recently processed withdrawal requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-20 rounded"></div>
                      </TableCell>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-16 rounded"></div>
                      </TableCell>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-12 rounded ml-auto"></div>
                      </TableCell>
                      <TableCell>
                        <div className="animate-pulse bg-muted h-4 w-16 rounded"></div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : financeStats.withdrawals.length > 0 ? (
                  financeStats.withdrawals.map((withdrawal) => (
                    <TableRow key={withdrawal.id}>
                      <TableCell className="font-medium">
                        {withdrawal.user}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{withdrawal.method}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(withdrawal.amount)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(withdrawal.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-8 text-muted-foreground"
                    >
                      No withdrawals found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

     
    </div>
  );
}
