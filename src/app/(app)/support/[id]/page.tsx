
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
import { supportTickets, users, vendors, financialData, type SupportTicket } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Phone, MessageSquare, AlertTriangle, Pen, Send, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Textarea } from "@/components/ui/textarea";

const statusVariantMap: {
  [key: string]: "default" | "secondary" | "outline" | "destructive";
} = {
  Resolved: "default",
  "In Progress": "secondary",
  Open: "outline",
  Escalated: "destructive",
};

const priorityVariantMap: {
  [key: string]: "default" | "secondary" | "outline" | "destructive";
} = {
  Low: "default",
  Medium: "secondary",
  High: "destructive",
  Urgent: "destructive",
};

export default function SupportTicketDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = params.id as string;

  const ticket = supportTickets.find((t) => t.id === id);
  const user = users.find(u => u.id === ticket?.userId);
  const vendor = vendors.find(v => v.name === ticket?.vendor);
  const userAvatar = PlaceHolderImages.find(p => p.id.startsWith('user-avatar-'));
  
  // Find a matching refund request for the order in the ticket
  const refundRequest = ticket?.orderId ? financialData.recentRefunds.find(r => r.orderId === ticket.orderId) : undefined;


  if (!ticket || !user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Ticket Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The requested support ticket or user could not be found.</p>
        </CardContent>
      </Card>
    );
  }
  
  const handleAction = (action: string, description?: string) => {
    toast({
      title: `Action: ${action}`,
      description: description || `Ticket ${ticket.id} has been updated.`,
    });
  };

  const handleResolve = () => {
    handleAction('Ticket Resolved');
    router.push('/support');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
        <Button variant="outline" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Support Inbox
        </Button>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="text-xl md:text-2xl">{ticket.subject}</CardTitle>
                        <CardDescription>
                            Ticket <span className="font-mono">{ticket.id}</span> submitted on {ticket.date}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-4">
                            {ticket.messages.map((message, index) => (
                                <div key={index} className={`flex items-end gap-2 ${message.sender === 'admin' ? 'justify-end' : ''}`}>
                                    {message.sender === 'user' && (
                                        <Avatar className="h-8 w-8">
                                            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={user.name} data-ai-hint={userAvatar.imageHint} />}
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={`max-w-lg rounded-lg p-3 text-sm md:text-base ${message.sender === 'user' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                                        <p>{message.text}</p>
                                        <p className="text-xs mt-1 opacity-70 text-right">{message.timestamp}</p>
                                    </div>
                                     {message.sender === 'admin' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>A</AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                        </div>
                         <Separator />
                        <div className="space-y-4">
                             <h3 className="font-semibold">Reply to Customer</h3>
                             <Textarea placeholder="Type your message here..." className="min-h-[100px]" />
                             <Button onClick={() => handleAction('Message Sent', 'Your message has been sent to the customer.')}>
                                 <Send className="mr-2 h-4 w-4" />
                                 Send Message
                             </Button>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Resolution Notes</CardTitle>
                        <CardDescription>Internal notes for how this issue was resolved.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Textarea placeholder="Add resolution notes here..." />
                    </CardContent>
                    <CardFooter>
                        <Button onClick={() => handleAction('Notes Saved', 'Resolution notes have been saved.')}>Save Notes</Button>
                    </CardFooter>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Ticket Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Status</span>
                            <Badge variant={statusVariantMap[ticket.status]}>{ticket.status}</Badge>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Priority</span>
                            <Badge variant={priorityVariantMap[ticket.priority]}>{ticket.priority}</Badge>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Category</span>
                            <span>{ticket.category}</span>
                        </div>
                        {ticket.orderId && (
                             <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Order ID</span>
                                <Link href={`/orders/${ticket.orderId}`} className="text-primary hover:underline font-mono">{ticket.orderId}</Link>
                            </div>
                        )}
                        <Separator />
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">User</span>
                             <Link href={`/users/${user.id}`} className="text-primary hover:underline">{user.name}</Link>
                        </div>
                         {vendor && (
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Vendor</span>
                                <Link href={`/vendors/${vendor.id}`} className="text-primary hover:underline">{vendor.name}</Link>
                            </div>
                         )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-2">
                        {user.phone && (
                            <>
                             <Link href={`tel:${user.phone}`} passHref>
                                <Button variant="outline" className="w-full justify-start">
                                    <Phone className="mr-2 h-4 w-4" /> Call Customer
                                </Button>
                            </Link>
                             <Link href={`https://wa.me/${user.phone.replace('+', '')}`} target="_blank" passHref>
                                <Button variant="outline" className="w-full justify-start">
                                    <MessageSquare className="mr-2 h-4 w-4" /> WhatsApp Customer
                                </Button>
                            </Link>
                            </>
                        )}
                        <Button variant="outline" className="w-full justify-start" onClick={() => handleAction('Live Chat Started')}>
                            <MessageSquare className="mr-2 h-4 w-4" /> Start Live Chat
                        </Button>
                         <Button variant="secondary" className="w-full justify-start" onClick={() => handleAction('Ticket Escalated')}>
                            <AlertTriangle className="mr-2 h-4 w-4" /> Escalate
                        </Button>
                        <Button className="w-full justify-start" onClick={handleResolve}>
                            <Pen className="mr-2 h-4 w-4" /> Mark as Resolved
                        </Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Disciplinary & Compensation</CardTitle>
                    </CardHeader>
                     <CardContent className="grid gap-2">
                         <Button variant="outline" className="w-full justify-start text-yellow-600 hover:text-yellow-700" onClick={() => handleAction('User Flagged', `${user.name} has been flagged.`)}>
                             <ShieldAlert className="mr-2 h-4 w-4" /> Flag User
                         </Button>
                         {vendor && (
                            <Button variant="outline" className="w-full justify-start text-yellow-600 hover:text-yellow-700" onClick={() => handleAction('Vendor Flagged', `${vendor.name} has been flagged.`)}>
                                <ShieldAlert className="mr-2 h-4 w-4" /> Flag Vendor
                            </Button>
                         )}
                         <Separator />
                          {refundRequest && (
                            <Button asChild variant="destructive" className="w-full justify-start">
                                <Link href={`/finance/refunds/${refundRequest.id}`}>Issue Refund</Link>
                            </Button>
                         )}
                         <Button asChild variant="secondary" className="w-full justify-start">
                            <Link href={`/users/${user.id}`}>Adjust Loyalty Points</Link>
                         </Button>
                    </CardContent>
                </Card>

            </div>
        </div>
    </div>
  );
}
