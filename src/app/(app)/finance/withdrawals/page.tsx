
"use client";

import React, { useState } from 'react';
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
import { withdrawalRequests as initialRequests, vendors, type WithdrawalRequest } from "@/lib/data";
import { useToast } from '@/hooks/use-toast';
import { CheckCircle } from 'lucide-react';

export default function WithdrawalsPage() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<WithdrawalRequest[]>(initialRequests);

  const handleMarkAsPaid = (requestId: string) => {
    setRequests(currentRequests =>
      currentRequests.map(req =>
        req.id === requestId ? { ...req, status: 'Paid' } : req
      )
    );
    toast({
      title: 'Withdrawal Paid',
      description: 'The withdrawal has been marked as paid.',
    });
  };

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Vendor Withdrawals</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Withdrawal Requests</CardTitle>
          <CardDescription>
            Review and process pending withdrawal requests from vendors for manual disbursement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Account Details</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map(request => {
                const vendor = vendors.find(v => v.id === request.vendorId);
                if (!vendor) return null;

                const accountDetails = request.method === 'M-Pesa'
                  ? (
                    <div>
                      <p className="font-semibold">{vendor.payoutInfo.mpesa.name}</p>
                      <p className="text-sm text-muted-foreground">{vendor.payoutInfo.mpesa.phone}</p>
                    </div>
                  )
                  : (
                    <div>
                      <p className="font-semibold">{vendor.payoutInfo.bank.accountName}</p>
                      <p className="text-sm text-muted-foreground">
                        {vendor.payoutInfo.bank.bank} - {vendor.payoutInfo.bank.accountNumber}
                      </p>
                    </div>
                  );

                return (
                  <TableRow key={request.id}>
                    <TableCell className="font-medium">{vendor.name}</TableCell>
                    <TableCell>{request.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{request.method}</Badge>
                    </TableCell>
                    <TableCell>{accountDetails}</TableCell>
                    <TableCell className="text-right font-mono">
                      KSh {request.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      {request.status === 'Pending' ? (
                        <Button
                          size="sm"
                          onClick={() => handleMarkAsPaid(request.id)}
                        >
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Mark as Paid
                        </Button>
                      ) : (
                        <Badge variant="default">Paid</Badge>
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
  );
}
