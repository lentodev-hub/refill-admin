
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Gift, Star, Trophy, User } from "lucide-react";
import { loyaltyData, analyticsData, type Product, type Vendor, users } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AddRewardDialog } from "./components/add-reward-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export default function LoyaltyPage() {
  const winnerImages = PlaceHolderImages.filter(p => p.id.startsWith('winner-'));
  const topUser = users.find(u => u.name === loyaltyData.topUser.name);

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Loyalty & Rewards</h1>
        <AddRewardDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points Issued</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loyaltyData.totalPoints.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all customers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Points Redeemed</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loyaltyData.pointsRedeemed.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Link href={topUser ? `/users/${topUser.id}` : '/users'}>
            <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Top Customer</CardTitle>
                <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{loyaltyData.topUser.name}</div>
                <p className="text-xs text-muted-foreground">{loyaltyData.topUser.points.toLocaleString()} points</p>
            </CardContent>
            </Card>
        </Link>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Redeemed</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loyaltyData.mostRedeemed}</div>
            <p className="text-xs text-muted-foreground">Popular choice this month</p>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Past Winners</CardTitle>
          <CardDescription>
            Celebrating our recent loyalty event winners.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {winnerImages.map((winner) => (
                <div key={winner.id} className="flex flex-col items-center gap-2">
                    <Avatar className="h-24 w-24 border-2 border-primary">
                        <Image src={winner.imageUrl} alt="Winner photo" width={96} height={96} data-ai-hint={winner.imageHint} />
                        <AvatarFallback>W</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                        <p className="font-semibold text-sm">Winner Name</p>
                        <p className="text-xs text-muted-foreground">KSh 500 Voucher</p>
                    </div>
                </div>
            ))}
        </CardContent>
      </Card>


      <Card>
        <CardHeader>
          <CardTitle>Reward Configuration</CardTitle>
          <CardDescription>
            Manage the rewards available in the loyalty program.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reward</TableHead>
                <TableHead className="text-center">Points Required</TableHead>
                <TableHead className="text-right">Cost to Business</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analyticsData.loyaltyProgram.rewards.map((reward) => (
                <TableRow key={reward.name}>
                  <TableCell className="font-medium">{reward.name}</TableCell>
                  <TableCell className="text-center">{reward.points.toLocaleString()}</TableCell>
                  <TableCell className="text-right">KSh {reward.cost.toLocaleString()}</TableCell>
                  <TableCell className="text-center">
                    <Badge>Active</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <AddRewardDialog reward={reward} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="border-t pt-6">
            <p className="text-sm text-muted-foreground">
                Set high redemption thresholds to protect profit margins. Consider promotional periods to boost engagement.
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
