"use client";

import { MoreHorizontal, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect, useState } from "react";
import { cancelAndReassignOrder } from "./actions";
import { getOrders, type Order } from "@/lib/api/orders";

const statusVariantMap: {
  [key: string]: "default" | "secondary" | "outline" | "destructive";
} = {
  delivered: "default",
  confirmed: "secondary",
  "in-transit": "outline",
  pending: "secondary",
  arrived: "outline",
  cancelled: "destructive",
};

const statusDisplayMap: { [key: string]: string } = {
  pending: "Processing",
  confirmed: "Confirmed",
  "in-transit": "Shipped",
  arrived: "Arrived",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

function OrderTable({ ordersToShow }: { ordersToShow: Order[] }) {
  const { toast } = useToast();
  const router = useRouter();

  const handleActionClick = (message: string) => {
    toast({
      title: "Action Triggered",
      description: message,
    });
  };

  const handleCancelAndReassign = async (orderId: string) => {
    try {
      const result = await cancelAndReassignOrder(orderId);
      toast({
        title: "Order Reassigned",
        description: `Order ${result.reassignedOrder.id} has been reassigned to ${result.reassignedOrder.vendor}.`,
      });
      router.refresh();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reassign order.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getUserDisplayName = (order: Order) => {
    return order.user?.name || `User ${order.userId}`;
  };

  const getVendorDisplayName = (order: Order) => {
    return (
      order.vendor?.businessName ||
      order.vendor?.name ||
      `Vendor ${order.vendorId}`
    );
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead className="hidden md:table-cell">Vendor</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden md:table-cell">Date</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ordersToShow.map((order) => (
          <TableRow key={order.id}>
            <TableCell>
              <div className="font-medium">{getUserDisplayName(order)}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {order.id}
              </div>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {getVendorDisplayName(order)}
            </TableCell>
            <TableCell>
              <Badge variant={statusVariantMap[order.status] || "outline"}>
                {statusDisplayMap[order.status] || order.status}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {formatDate(order.createdAt)}
            </TableCell>
            <TableCell className="text-right">
              KSh {order.totalAmount.toLocaleString()}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem
                    onSelect={() => router.push(`/orders/${order.id}`)}
                  >
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => router.push(`/orders/${order.id}/track`)}
                  >
                    Track Order
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => router.push(`/orders/${order.id}/contact`)}
                  >
                    Contact Customer
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => router.push(`/orders/${order.id}/assign`)}
                  >
                    Assign to Vendor
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={() => handleCancelAndReassign(order.id)}
                    disabled={order.status !== "cancelled"}
                  >
                    Cancel & Reassign
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function OrdersPage() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  const handleActionClick = (message: string) => {
    toast({
      title: "Action Triggered",
      description: message,
    });
  };

  const fetchOrders = async (status?: string) => {
   

    try {
      setLoading(true);
      const response = await getOrders("token", status, 1, 50);
      setOrders(response.orders);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast({
        title: "Error",
        description: "Failed to load orders",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    fetchOrders(value === "all" ? undefined : value);
  };

  const tabContent = [
    { value: "all", orders: orders },
    { value: "pending", orders: orders.filter((o) => o.status === "pending") },
    {
      value: "confirmed",
      orders: orders.filter((o) => o.status === "confirmed"),
    },
    {
      value: "in-transit",
      orders: orders.filter((o) => o.status === "in-transit"),
    },
    {
      value: "delivered",
      orders: orders.filter((o) => o.status === "delivered"),
    },
    {
      value: "cancelled",
      orders: orders.filter((o) => o.status === "cancelled"),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading orders...</div>
      </div>
    );
  }

  return (
    <Tabs defaultValue="all" value={activeTab} onValueChange={handleTabChange}>
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Processing</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="in-transit">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled" className="hidden sm:flex">
            Cancelled
          </TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="hidden sm:flex"
            onClick={() => handleActionClick("Export button clicked.")}
          >
            Export
          </Button>
          <Button
            size="sm"
            className="h-8 gap-1"
            onClick={() => handleActionClick("Add Order button clicked.")}
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Order
            </span>
          </Button>
        </div>
      </div>
      {tabContent.map((tab) => (
        <TabsContent value={tab.value} key={tab.value}>
          <Card>
            <CardHeader>
              <CardTitle>Orders</CardTitle>
              <CardDescription>
                Manage your orders and view their sales performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {tab.orders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No orders found</p>
                </div>
              ) : (
                <OrderTable ordersToShow={tab.orders} />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
