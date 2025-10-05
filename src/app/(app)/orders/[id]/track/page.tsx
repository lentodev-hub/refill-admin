import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { orders } from "@/lib/data";
import { MapPin, Package, Truck, User } from "lucide-react";
import Image from "next/image";

export default function TrackOrderPage({ params }: { params: { id: string } }) {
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

  const deliverySteps = [
    { status: "Order Placed", date: "Oct 28, 2023 10:30 AM", completed: true },
    {
      status: "Processing",
      date: "Oct 28, 2023 10:35 AM",
      completed: true,
    },
    { status: "Out for Delivery", date: "Oct 28, 2023 11:15 AM", completed: order.status !== 'Processing' },
    { status: "Delivered", date: "", completed: order.status === 'Delivered' },
  ];

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-start gap-4">
          <div className="flex-1">
            <CardTitle>Track Order</CardTitle>
            <CardDescription>
              Order <span className="font-mono">{order.id}</span>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Contact Support
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative h-96 w-full rounded-lg overflow-hidden border">
            <Image
              src="https://picsum.photos/seed/map1/1200/800"
              alt="Delivery Map"
              layout="fill"
              objectFit="cover"
              data-ai-hint="delivery map"
            />
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <User className="h-6 w-6 text-muted-foreground mt-1" />
              <div>
                <p className="font-medium">{order.user}</p>
                <p className="text-sm text-muted-foreground">Customer</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-muted-foreground mt-1" />
              <div>
                <p className="font-medium">123 Main St, Nairobi</p>
                <p className="text-sm text-muted-foreground">Delivery Address</p>
              </div>
            </div>
             <Separator />
            <div className="flex items-start gap-4">
              <Package className="h-6 w-6 text-muted-foreground mt-1" />
              <div>
                <p className="font-medium">{order.items}</p>
                <p className="text-sm text-muted-foreground">
                  KSh {order.amount.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Delivery Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
                <div className="absolute left-3.5 top-0 h-full w-0.5 bg-border -z-10"></div>
                 {deliverySteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-4 mb-6">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-primary text-primary-foreground' : 'bg-muted border'}`}>
                            <Truck className="h-4 w-4" />
                        </div>
                        <div>
                            <p className="font-medium">{step.status}</p>
                            <p className="text-sm text-muted-foreground">{step.date}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
