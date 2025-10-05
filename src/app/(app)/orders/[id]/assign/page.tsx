
"use client";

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
import { vendors, orders } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useParams } from "next/navigation";

export default function AssignOrderPage() {
  const params = useParams();
  const id = params.id as string;
  const { toast } = useToast();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Order Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested order could not be found.</p>
        </CardContent>
      </Card>
    );
  }

  const handleAssign = (vendorName: string) => {
    toast({
      title: "Order Assigned",
      description: `Order ${order.id} has been successfully assigned to ${vendorName}.`,
    });
    // Here you would typically also update the order's vendor in your backend.
  };

  const availableVendors = vendors.filter(v => v.status === 'approved');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assign Order</CardTitle>
        <CardDescription>
          Re-assign order <span className="font-mono">{order.id}</span> from <strong>{order.vendor}</strong> to a new vendor.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vendor</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {availableVendors.map((vendor) => (
              <TableRow key={vendor.id}>
                <TableCell>
                  <div className="font-medium">{vendor.name}</div>
                  <div className="text-sm text-muted-foreground">{vendor.id}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{vendor.rating.toFixed(1)} ★</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" onClick={() => handleAssign(vendor.name)}>
                    Assign <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
