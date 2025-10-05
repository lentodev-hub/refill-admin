
import { BarChart, DollarSign, Percent, Gift, TrendingUp, TrendingDown, Wallet } from "lucide-react";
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
import { Progress } from "@/components/ui/progress";
import { analyticsData } from "@/lib/data";
import { RevenueChart } from "../dashboard/components/revenue-chart";

export default function ReportsPage() {
  const { directProfits, vendorWithdrawals, loyaltyProgram, monthlyProjection } = analyticsData;
  const loyaltySpendPercentage = (monthlyProjection.loyaltySpending / monthlyProjection.subtotal) * 100;

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit (Monthly)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSh {monthlyProjection.netProfit.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Projected net profit for this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Direct Product Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSh {monthlyProjection.directProductProfit.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              From gas and water sales
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendor Withdrawal Fees</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSh {monthlyProjection.vendorWithdrawalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Based on 5% commission on instant withdrawals
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Loyalty Spend */}
      <Card>
        <CardHeader>
          <CardTitle>Loyalty Program Spend</CardTitle>
          <CardDescription>
            Monitoring loyalty costs to ensure they stay within profit margins.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-destructive">
                    - KSh {monthlyProjection.loyaltySpending.toLocaleString()}
                </div>
                <div className="text-sm">
                    <span className={`font-bold ${loyaltySpendPercentage > 8 ? 'text-destructive' : 'text-green-600'}`}>
                        {loyaltySpendPercentage.toFixed(2)}%
                    </span>
                    <span className="text-muted-foreground"> of subtotal profit</span>
                </div>
            </div>
            <Progress value={loyaltySpendPercentage} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>Target: 5-8%</span>
                <span>
                    {loyaltySpendPercentage > 8 
                        ? "Spending exceeds target" 
                        : "Spending within target"
                    }
                </span>
            </div>
        </CardContent>
      </Card>


      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profit Margins & Commissions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Direct Profit Margins</CardTitle>
              <CardDescription>Guaranteed income per order.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Profit per Sale</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>6kg Gas Refill</TableCell>
                    <TableCell className="text-right font-medium">KSh {directProfits.gas6kg.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>13kg Gas Refill</TableCell>
                    <TableCell className="text-right font-medium">KSh {directProfits.gas13kg.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>20L Water Delivery</TableCell>
                    <TableCell className="text-right font-medium">KSh {directProfits.water20L.toLocaleString()}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vendor Withdrawals</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Percent className="h-6 w-6 text-primary" />
              </div>
              <div>
                  <p className="text-2xl font-bold">{vendorWithdrawals.commissionRate}%</p>
                  <p className="text-sm text-muted-foreground">Fee on instant withdrawals</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loyalty Program Costs */}
        <Card>
          <CardHeader>
            <CardTitle>Loyalty Program Costs</CardTitle>
            <CardDescription>The cost to the business for each reward redemption.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reward</TableHead>
                  <TableHead className="text-center">Points</TableHead>
                  <TableHead className="text-right">Cost to Us</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loyaltyProgram.rewards.map((reward) => (
                  <TableRow key={reward.name}>
                    <TableCell>{reward.name}</TableCell>
                    <TableCell className="text-center">{reward.points.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-medium">KSh {reward.cost.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

       {/* Reports & Analytics */}
      <Card>
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
            <CardDescription>
              Daily, weekly, and monthly breakdown of profits vs. loyalty spend.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <RevenueChart />
          </CardContent>
        </Card>
    </div>
  );
}
