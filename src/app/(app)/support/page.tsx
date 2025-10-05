
"use client";

import { MoreHorizontal, PlusCircle, AlertTriangle, ShieldCheck, ShieldX, Package, CreditCard, Gift, Bug, Store } from "lucide-react";
import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supportTickets, type SupportTicket } from "@/lib/data";

type TicketStatus = "Open" | "In Progress" | "Resolved" | "Escalated";
type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

const statusVariantMap: { [key in TicketStatus]: "default" | "secondary" | "outline" | "destructive" } = {
  "Resolved": "default",
  "In Progress": "secondary",
  "Open": "outline",
  "Escalated": "destructive",
};

const priorityVariantMap: { [key in TicketPriority]: "default" | "secondary" | "destructive" } = {
  "Low": "secondary",
  "Medium": "default",
  "High": "destructive",
  "Urgent": "destructive",
};

const categoryIcons: { [key: string]: React.ElementType } = {
    'Delivery': Package,
    'Payment': CreditCard,
    'Loyalty Points': Gift,
    'App Errors': Bug,
    'Vendor Issues': Store,
}

function SupportPageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get('category');

    const getCategoryCount = (category: string) => {
        return supportTickets.filter(t => t.category === category && t.status !== 'Resolved').length;
    }

    const categories = ['Delivery', 'Payment', 'Loyalty Points', 'App Errors', 'Vendor Issues'];

    const filteredTickets = categoryFilter
        ? supportTickets.filter(ticket => ticket.category === categoryFilter)
        : supportTickets;

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                 <h1 className="text-3xl font-bold tracking-tight">Support Inbox</h1>
                <p className="text-muted-foreground">
                    Centralized hub for all customer and vendor support issues.
                </p>
            </div>
             <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                New Ticket
                </span>
            </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {categories.map(category => {
                const Icon = categoryIcons[category];
                const count = getCategoryCount(category);
                return (
                    <Link key={category} href={`/support?category=${encodeURIComponent(category)}`}>
                        <Card className="hover:bg-muted/50 transition-colors">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{category}</CardTitle>
                                {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{count}</div>
                                <p className="text-xs text-muted-foreground">
                                    open tickets
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                )
            })}
        </div>


        <Card>
        <CardHeader>
            <CardTitle>{categoryFilter ? `${categoryFilter} Tickets` : 'All Tickets'}</CardTitle>
            <CardDescription>
            Manage and respond to all support tickets.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {filteredTickets.map((ticket) => (
                <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.user}</TableCell>
                    <TableCell>{ticket.subject}</TableCell>
                    <TableCell>
                    <Badge variant={statusVariantMap[ticket.status]}>{ticket.status}</Badge>
                    </TableCell>
                    <TableCell>
                    <Badge variant={priorityVariantMap[ticket.priority]}>{ticket.priority}</Badge>
                    </TableCell>
                    <TableCell>{ticket.category}</TableCell>
                    <TableCell className="hidden md:table-cell">{ticket.date}</TableCell>
                    <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost" >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onSelect={() => router.push(`/support/${ticket.id}`)}>
                            View Ticket
                        </DropdownMenuItem>
                        <DropdownMenuItem>Assign to Admin</DropdownMenuItem>
                         <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                            Close Ticket
                        </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
        </Card>
    </div>
  );
}


export default function SupportPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SupportPageContent />
        </Suspense>
    )
}
