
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
import { Badge } from "@/components/ui/badge";
import { orders, type Order } from "@/lib/data";

const statusVariantMap: {
  [key: string]: "default" | "secondary" | "outline" | "destructive";
} = {
  Delivered: "default",
  Processing: "secondary",
  Shipped: "outline",
  Cancelled: "destructive",
};

export default function OrderDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Details</CardTitle>
        <CardDescription>
          Details for order <span className="font-mono">{order.id}</span>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <h3 className="font-semibold">Customer</h3>
              <p>{order.user}</p>
            </div>
            <div>
              <h3 className="font-semibold">Vendor</h3>
              <p>{order.vendor}</p>
            </div>
            <div>
              <h3 className="font-semibold">Date</h3>
              <p>{order.date}</p>
            </div>
            <div>
              <h3 className="font-semibold">Status</h3>
              <p>
                <Badge variant={statusVariantMap[order.status] || "outline"}>
                  {order.status}
                </Badge>
              </p>
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>{order.items}</TableCell>
                <TableCell className="text-right">
                  KSh {order.amount.toLocaleString()}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
