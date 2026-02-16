import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { RevenueChart } from "@/components/RevenueChart";
import { RecentTransactions } from "@/components/RecentTransactions";
import { SpendingBreakdown } from "@/components/SpendingBreakdown";
import { DollarSign, TrendingUp, TrendingDown, CreditCard } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Welcome back, Jordan</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's your financial overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Balance"
            value="$48,295.40"
            change="+12.5%"
            trend="up"
            icon={DollarSign}
          />
          <StatCard
            title="Income"
            value="$12,840.00"
            change="+8.2%"
            trend="up"
            icon={TrendingUp}
          />
          <StatCard
            title="Expenses"
            value="$6,420.50"
            change="-3.1%"
            trend="down"
            icon={TrendingDown}
          />
          <StatCard
            title="Active Cards"
            value="4"
            change="2 virtual"
            trend="neutral"
            icon={CreditCard}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <div>
            <SpendingBreakdown />
          </div>
        </div>

        <div className="mt-4">
          <RecentTransactions />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
