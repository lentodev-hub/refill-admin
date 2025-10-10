// app/finance/withdrawals/page.tsx
"use client";

import React, { useState, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  PlayCircle,
  Filter,
  ArrowLeft,
} from "lucide-react";
import {
  getWithdrawals,
  approveWithdrawal,
  processScheduledWithdrawals,
  type Withdrawal,
} from "@/lib/api/withdrawals";
import { useAuth } from "@/lib/contexts/auth-context";
import Link from "next/link";

export default function WithdrawalsPage() {
  const { toast } = useToast();
  const { user, token } = useAuth();
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("pending");

  const fetchWithdrawals = async () => {
    // if (!token) return;
    console.log("fetching data");

    try {
      setLoading(true);
      const response = await getWithdrawals(token, statusFilter);
      console.log(response.data);
      if (response.success) {
        setWithdrawals(response.data);
      }
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Failed to fetch withdrawals",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWithdrawals();
  }, [statusFilter, token]);

  const handleApprove = async (withdrawalId: string) => {
    if (!token) return; // Use token directly, not user?.token

    setProcessing(withdrawalId);
    try {
      const response = await approveWithdrawal(token, withdrawalId); // Use token here

      if (response.success) {
        toast({
          title: "Withdrawal Approved",
          description:
            "The withdrawal has been approved and will be processed.",
        });
        // Refresh the list
        fetchWithdrawals();
      }
    } catch (error) {
      toast({
        title: "Approval Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to approve withdrawal",
        variant: "destructive",
      });
    } finally {
      setProcessing(null);
    }
  };

  const handleProcessScheduled = async () => {
    if (!token) return;

    setProcessing("scheduled");
    try {
      const response = await processScheduledWithdrawals(token);

      if (response.success) {
        toast({
          title: "Scheduled Withdrawals Processed",
          description: `Successfully processed ${response.processed} scheduled withdrawals.`,
        });
        // Refresh the list
        fetchWithdrawals();
      }
    } catch (error) {
      toast({
        title: "Processing Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to process scheduled withdrawals",
        variant: "destructive",
      });
    } finally {
      setProcessing(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { variant: "secondary" as const, label: "Pending", icon: Clock },
      approved: {
        variant: "default" as const,
        label: "Approved",
        icon: CheckCircle,
      },
      processing: {
        variant: "default" as const,
        label: "Processing",
        icon: PlayCircle,
      },
      completed: {
        variant: "default" as const,
        label: "Completed",
        icon: CheckCircle,
      },
      failed: {
        variant: "destructive" as const,
        label: "Failed",
        icon: AlertCircle,
      },
      cancelled: {
        variant: "outline" as const,
        label: "Cancelled",
        icon: AlertCircle,
      },
    };

    const config =
      statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const IconComponent = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1 w-fit">
        <IconComponent className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    return (
      <Badge variant={type === "instant" ? "default" : "outline"}>
        {type === "instant" ? "Instant" : "Scheduled"}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/finance">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Finance
            </Button>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">
            Withdrawal Requests
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={handleProcessScheduled}
            disabled={processing === "scheduled"}
          >
            <PlayCircle className="mr-2 h-4 w-4" />
            {processing === "scheduled" ? "Processing..." : "Process Scheduled"}
          </Button>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
              <option value="all">All</option>
            </select>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Withdrawal Management</CardTitle>
          <CardDescription>
            Review and process withdrawal requests from users. Approve pending
            requests for processing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-sm text-muted-foreground">
                Loading withdrawals...
              </p>
            </div>
          ) : withdrawals.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No withdrawals found.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Fee</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {withdrawals.map((withdrawal) => (
                  <TableRow key={withdrawal._id}>
                    <TableCell>
                      <div>
                        <p className="font-semibold">{withdrawal.user.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {withdrawal.user.email}
                        </p>
                        {withdrawal.user.phone && (
                          <p className="text-sm text-muted-foreground">
                            {withdrawal.user.phone}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(withdrawal.createdAt)}</TableCell>
                    <TableCell>
                      {getTypeBadge(withdrawal.type)}
                      {withdrawal.scheduledFor && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Scheduled: {formatDate(withdrawal.scheduledFor)}
                        </p>
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="font-mono text-sm">
                        {withdrawal.destination}
                      </p>
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold">
                      KSh {withdrawal.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm text-muted-foreground">
                      {withdrawal.fee > 0
                        ? `KSh ${withdrawal.fee.toLocaleString()}`
                        : "Free"}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(withdrawal.status)}
                      {withdrawal.failureReason && (
                        <p className="text-xs text-red-500 mt-1">
                          {withdrawal.failureReason}
                        </p>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {withdrawal.status === "pending" ? (
                        <Button
                          size="sm"
                          onClick={() => handleApprove(withdrawal._id)}
                          disabled={processing === withdrawal._id}
                        >
                          {processing === withdrawal._id ? (
                            <>
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2"></div>
                              Approving...
                            </>
                          ) : (
                            <>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve
                            </>
                          )}
                        </Button>
                      ) : withdrawal.status === "failed" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleApprove(withdrawal._id)}
                          disabled={processing === withdrawal._id}
                        >
                          Retry
                        </Button>
                      ) : (
                        <Badge variant="outline">
                          {withdrawal.status.charAt(0).toUpperCase() +
                            withdrawal.status.slice(1)}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
