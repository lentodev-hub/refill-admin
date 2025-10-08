//refund/id/page.tsx
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { financialData, orders, users } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { useParams, useRouter } from "next/navigation";
import { CheckCircle, XCircle, ArrowLeft, Phone } from "lucide-react";
import Link from "next/link";

export default function RefundDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = params.id as string;

  const refund = financialData.recentRefunds.find((r) => r.id === id);
  const order = orders.find(o => o.id === refund?.orderId);
  const user = users.find(u => u.name === refund?.user);

  if (!refund || !order || !user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Refund Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested refund, associated order, or user could not be found.</p>
        </CardContent>
      </Card>
    );
  }
  
  const handleDecision = (decision: "Approved" | "Declined") => {
    toast({
      title: `Refund ${decision}`,
      description: `The refund request for order ${refund.orderId} has been ${decision.toLowerCase()}.`,
      variant: decision === 'Declined' ? 'destructive' : 'default',
    });
    router.push("/finance");
  };


  return (
    <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Finance
        </Button>

        <Card>
        <CardHeader>
            <CardTitle>Review Refund Request</CardTitle>
            <CardDescription>
            Review the details below and decide whether to approve or decline this refund.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div>
                    <h3 className="font-semibold text-muted-foreground">Customer</h3>
                    <div className="flex items-center gap-2">
                        <Link href={`/users/${user.id}/contact`} className="text-primary underline-offset-4 hover:underline">
                        {refund.user}
                        </Link>
                        {user.phone && (
                            <Link href={`tel:${user.phone}`} passHref>
                                <Button variant="outline" size="icon" className="h-7 w-7">
                                    <Phone className="h-4 w-4" />
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold text-muted-foreground">Order ID</h3>
                    <p className="font-mono">{refund.orderId}</p>
                </div>
                 <div>
                    <h3 className="font-semibold text-muted-foreground">Refund Status</h3>
                    <Badge variant={refund.status === 'Pending' ? 'secondary' : 'default'}>{refund.status}</Badge>
                </div>
            </div>

            <Separator />
            
             <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div>
                    <h3 className="font-semibold text-muted-foreground">Order Amount</h3>
                    <p>KSh {order.amount.toLocaleString()}</p>
                </div>
                <div>
                    <h3 className="font-semibold text-muted-foreground">Refund Amount</h3>
                    <p className="font-bold">KSh {refund.amount.toLocaleString()}</p>
                </div>
                 <div>
                    <h3 className="font-semibold text-muted-foreground">Order Date</h3>
                    <p>{order.date}</p>
                </div>
            </div>

             <Separator />

            <div>
                <h3 className="font-semibold text-muted-foreground">Reason for Refund</h3>
                <p className="mt-1 p-3 bg-muted rounded-md border">{refund.reason}</p>
            </div>


        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            <Button variant="destructive" onClick={() => handleDecision('Declined')}>
                <XCircle className="mr-2 h-4 w-4" />
                Decline Refund
            </Button>
            <Button onClick={() => handleDecision('Approved')}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve Refund
            </Button>
        </CardFooter>
        </Card>
    </div>
  );
}
