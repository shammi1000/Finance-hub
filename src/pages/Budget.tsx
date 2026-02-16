import { DashboardLayout } from "@/components/DashboardLayout";

const budgets = [
  { category: "Housing", spent: 1800, budget: 2000, color: "hsl(160, 84%, 39%)" },
  { category: "Food & Dining", spent: 680, budget: 800, color: "hsl(210, 100%, 56%)" },
  { category: "Transportation", spent: 310, budget: 400, color: "hsl(38, 92%, 50%)" },
  { category: "Entertainment", spent: 220, budget: 200, color: "hsl(270, 76%, 53%)" },
  { category: "Shopping", spent: 450, budget: 500, color: "hsl(0, 72%, 51%)" },
  { category: "Health", spent: 80, budget: 150, color: "hsl(180, 60%, 45%)" },
  { category: "Utilities", spent: 190, budget: 250, color: "hsl(220, 60%, 50%)" },
];

const Budget = () => {
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const totalBudget = budgets.reduce((s, b) => s + b.budget, 0);

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Budget</h1>
          <p className="text-sm text-muted-foreground mt-1">Track your monthly spending limits</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="stat-card text-center">
            <p className="text-xs text-muted-foreground mb-1">Total Budget</p>
            <p className="text-2xl font-bold font-mono text-foreground">${totalBudget.toLocaleString()}</p>
          </div>
          <div className="stat-card text-center">
            <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
            <p className="text-2xl font-bold font-mono text-foreground">${totalSpent.toLocaleString()}</p>
          </div>
          <div className="stat-card text-center">
            <p className="text-xs text-muted-foreground mb-1">Remaining</p>
            <p className="text-2xl font-bold font-mono text-primary">${(totalBudget - totalSpent).toLocaleString()}</p>
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-5">Category Budgets</h3>
          <div className="space-y-5">
            {budgets.map((b) => {
              const pct = Math.min((b.spent / b.budget) * 100, 100);
              const over = b.spent > b.budget;
              return (
                <div key={b.category}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-foreground font-medium">{b.category}</span>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-foreground">${b.spent.toLocaleString()}</span>
                      <span className="text-muted-foreground">/ ${b.budget.toLocaleString()}</span>
                      {over && (
                        <span className="text-destructive font-medium">Over</span>
                      )}
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: over ? "hsl(0, 72%, 51%)" : b.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Budget;
