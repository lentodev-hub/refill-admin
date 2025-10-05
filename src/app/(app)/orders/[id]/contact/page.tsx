
"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { orders, users } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { Phone, Send } from "lucide-react";
import { useParams } from "next/navigation";

export default function ContactCustomerPage() {
  const params = useParams();
  const id = params.id as string;
  const { toast } = useToast();
  const order = orders.find((o) => o.id === id);
  const user = users.find(u => u.name === order?.user);

  if (!order || !user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Order or Customer Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested order or customer could not be found.</p>
        </CardContent>
      </Card>
    );
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = formData.get("subject");
    const message = formData.get("message");

    toast({
      title: "Message Sent!",
      description: (
        <div className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <p className="text-white">To: {user.email}</p>
          <p className="text-white">Subject: {subject}</p>
          <p className="text-white">Message: {message}</p>
        </div>
      ),
    });
    (event.target as HTMLFormElement).reset();
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Contact Customer</CardTitle>
        <CardDescription>
          Send a message to {user.name} regarding order <span className="font-mono">{order.id}</span>.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="customer-email">Customer Email</Label>
              <Input id="customer-email" value={user.email} readOnly disabled />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="customer-phone">Customer Phone</Label>
              <Input id="customer-phone" value={user.phone || 'N/A'} readOnly disabled />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" name="subject" placeholder="Regarding your order..." required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Enter your message here..."
              className="min-h-[120px]"
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
           {user.phone && (
            <Link href={`tel:${user.phone}`} passHref>
              <Button variant="outline" asChild>
                <a>
                  <Phone className="mr-2 h-4 w-4" />
                  Call Customer
                </a>
              </Button>
            </Link>
          )}
          <Button type="submit">
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
