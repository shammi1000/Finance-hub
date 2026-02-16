import { ArrowDownLeft, ArrowUpRight, ShoppingBag, Coffee, Home, Car, Wifi } from "lucide-react";

const transactions = [
  { id: 1, name: "Salary Deposit", type: "income", amount: 5200, date: "Feb 12", icon: ArrowDownLeft, category: "Income" },
  { id: 2, name: "Amazon Purchase", type: "expense", amount: -129.99, date: "Feb 11", icon: ShoppingBag, category: "Shopping" },
  { id: 3, name: "Coffee Shop", type: "expense", amount: -8.50, date: "Feb 11", icon: Coffee, category: "Food" },
  { id: 4, name: "Rent Payment", type: "expense", amount: -1800, date: "Feb 10", icon: Home, category: "Housing" },
  { id: 5, name: "Uber Ride", type: "expense", amount: -24.30, date: "Feb 9", icon: Car, category: "Transport" },
  { id: 6, name: "Freelance Payment", type: "income", amount: 850, date: "Feb 8", icon: ArrowDownLeft, category: "Income" },
  { id: 7, name: "Netflix", type: "expense", amount: -15.99, date: "Feb 8", icon: Wifi, category: "Entertainment" },
];

export function RecentTransactions() {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Recent Transactions</h3>
        <a href="/transactions" className="text-xs text-primary hover:underline">View all</a>
      </div>
      <div className="space-y-1">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between py-2.5 px-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                tx.type === "income" ? "bg-primary/10" : "bg-muted"
              }`}>
                <tx.icon className={`w-4 h-4 ${
                  tx.type === "income" ? "text-primary" : "text-muted-foreground"
                }`} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{tx.name}</p>
                <p className="text-xs text-muted-foreground">{tx.category} · {tx.date}</p>
              </div>
            </div>
            <span className={`text-sm font-mono font-medium ${
              tx.type === "income" ? "text-primary" : "text-foreground"
            }`}>
              {tx.type === "income" ? "+" : ""}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
