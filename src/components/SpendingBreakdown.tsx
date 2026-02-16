import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Housing", value: 2400, color: "hsl(24, 95%, 53%)" },
  { name: "Food", value: 1200, color: "hsl(35, 90%, 55%)" },
  { name: "Transport", value: 800, color: "hsl(142, 70%, 45%)" },
  { name: "Shopping", value: 600, color: "hsl(15, 80%, 45%)" },
  { name: "Other", value: 420, color: "hsl(30, 10%, 45%)" },
];

export function SpendingBreakdown() {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="glass-card p-5 h-full">
      <h3 className="text-sm font-semibold text-foreground mb-4">Spending Breakdown</h3>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-2.5 mt-3">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-foreground font-medium">${item.value.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground w-8 text-right">
                {Math.round((item.value / total) * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
