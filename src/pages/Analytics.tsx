import { DashboardLayout } from "@/components/DashboardLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const monthlyData = [
  { month: "Jan", income: 4200, expenses: 2800, savings: 1400 },
  { month: "Feb", income: 5100, expenses: 3200, savings: 1900 },
  { month: "Mar", income: 4800, expenses: 2900, savings: 1900 },
  { month: "Apr", income: 6200, expenses: 3500, savings: 2700 },
  { month: "May", income: 5800, expenses: 3100, savings: 2700 },
  { month: "Jun", income: 7200, expenses: 3800, savings: 3400 },
];

const savingsData = [
  { month: "Jul", savings: 28000 },
  { month: "Aug", savings: 30500 },
  { month: "Sep", savings: 32800 },
  { month: "Oct", savings: 35200 },
  { month: "Nov", savings: 38100 },
  { month: "Dec", savings: 42000 },
  { month: "Jan", savings: 44500 },
  { month: "Feb", savings: 48295 },
];

const Analytics = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Deep insights into your finances</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            { label: "Avg. Monthly Income", value: "$5,550", sub: "Last 6 months" },
            { label: "Avg. Monthly Spend", value: "$3,217", sub: "Last 6 months" },
            { label: "Savings Rate", value: "42%", sub: "+5% from last quarter" },
          ].map((item) => (
            <div key={item.label} className="stat-card text-center">
              <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
              <p className="text-2xl font-bold font-mono text-foreground">{item.value}</p>
              <p className="text-xs text-primary mt-1">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Income vs Expenses</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 10%, 20%)" opacity={0.3} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(30, 10%, 45%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(30, 10%, 45%)" tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(30, 12%, 10%)",
                    border: "1px solid hsl(30, 10%, 18%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "hsl(35, 20%, 92%)",
                  }}
                />
                <Bar dataKey="income" fill="hsl(24, 95%, 53%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="hsl(142, 70%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Net Worth Growth</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 10%, 20%)" opacity={0.3} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(30, 10%, 45%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(30, 10%, 45%)" tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(30, 12%, 10%)",
                    border: "1px solid hsl(30, 10%, 18%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "hsl(35, 20%, 92%)",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Net Worth"]}
                />
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="hsl(24, 80%, 55%)"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "hsl(24, 80%, 55%)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
