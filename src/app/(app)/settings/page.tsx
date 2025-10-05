
"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {

    const { toast } = useToast();

    const handleSaveChanges = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        toast({
            title: "Settings Saved",
            description: "Your new settings have been successfully saved.",
        });
    }

  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Settings & Security</h1>
            <p className="text-muted-foreground">
                Manage commission rates, payment gateways, roles & permissions, and view audit trails.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Commission and Payment */}
            <div className="lg:col-span-2 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Commissions & Fees</CardTitle>
                        <CardDescription>
                        Set the rates for vendor commissions and withdrawal fees.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="commission-rate">Vendor Commission Rate (%)</Label>
                            <Input id="commission-rate" type="number" defaultValue="15" className="w-24" />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="withdrawal-fee">Instant Withdrawal Fee (%)</Label>
                            <Input id="withdrawal-fee" type="number" defaultValue="5" className="w-24" />
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                         <Button onClick={handleSaveChanges}>Save Changes</Button>
                    </CardFooter>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Payment Gateways</CardTitle>
                        <CardDescription>
                        Enable or disable payment methods for customers.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <Label htmlFor="mpesa-gateway" className="flex flex-col gap-1">
                                <span>M-Pesa</span>
                                <span className="text-xs text-muted-foreground">Primary payment method in Kenya.</span>
                            </Label>
                            <Switch id="mpesa-gateway" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between p-4 border rounded-lg">
                            <Label htmlFor="card-gateway" className="flex flex-col gap-1">
                                <span>Credit/Debit Card</span>
                                <span className="text-xs text-muted-foreground">Accept payments via Stripe.</span>
                            </Label>
                            <Switch id="card-gateway" />
                        </div>
                    </CardContent>
                     <CardFooter className="border-t px-6 py-4">
                         <Button onClick={handleSaveChanges}>Save Changes</Button>
                    </CardFooter>
                </Card>
            </div>

            {/* Column 2: Security */}
            <div className="lg:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Security</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="flex items-center justify-between">
                            <Label htmlFor="two-factor-auth">Two-Factor Authentication</Label>
                            <Switch id="two-factor-auth" />
                        </div>
                        <Separator />
                        <div>
                             <Button variant="outline" className="w-full">Change Password</Button>
                        </div>
                         <div>
                             <Button variant="outline" className="w-full">View Audit Logs</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
