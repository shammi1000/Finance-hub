import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", income: 4200, expenses: 2800 },
  { month: "Feb", income: 5100, expenses: 3200 },
  { month: "Mar", income: 4800, expenses: 2900 },
  { month: "Apr", income: 6200, expenses: 3500 },
  { month: "May", income: 5800, expenses: 3100 },
  { month: "Jun", income: 7200, expenses: 3800 },
  { month: "Jul", income: 6800, expenses: 3400 },
  { month: "Aug", income: 8100, expenses: 4200 },
  { month: "Sep", income: 7500, expenses: 3900 },
  { month: "Oct", income: 9200, expenses: 4500 },
  { month: "Nov", income: 8600, expenses: 4100 },
  { month: "Dec", income: 10400, expenses: 4800 },
];

export function RevenueChart() {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Revenue Overview</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Income vs Expenses</p>
        </div>
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-muted-foreground">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-chart-amber" />
            <span className="text-muted-foreground">Expenses</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(24, 95%, 53%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(24, 95%, 53%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(142, 70%, 45%)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="hsl(142, 70%, 45%)" stopOpacity={0} />
            </linearGradient>
          </defs>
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
            formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
          />
          <Area
            type="monotone"
            dataKey="income"
            stroke="hsl(24, 95%, 53%)"
            strokeWidth={2}
            fill="url(#incomeGradient)"
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="hsl(142, 70%, 45%)"
            strokeWidth={2}
            fill="url(#expenseGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
