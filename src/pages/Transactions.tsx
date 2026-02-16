import { DashboardLayout } from "@/components/DashboardLayout";
import { Search, Filter, Download } from "lucide-react";
import { useState } from "react";

const allTransactions = [
  { id: 1, name: "Salary Deposit", type: "income", amount: 5200, date: "2025-02-12", category: "Income", status: "Completed" },
  { id: 2, name: "Amazon Purchase", type: "expense", amount: -129.99, date: "2025-02-11", category: "Shopping", status: "Completed" },
  { id: 3, name: "Coffee Shop", type: "expense", amount: -8.5, date: "2025-02-11", category: "Food", status: "Completed" },
  { id: 4, name: "Rent Payment", type: "expense", amount: -1800, date: "2025-02-10", category: "Housing", status: "Completed" },
  { id: 5, name: "Uber Ride", type: "expense", amount: -24.3, date: "2025-02-09", category: "Transport", status: "Completed" },
  { id: 6, name: "Freelance Payment", type: "income", amount: 850, date: "2025-02-08", category: "Income", status: "Completed" },
  { id: 7, name: "Netflix", type: "expense", amount: -15.99, date: "2025-02-08", category: "Entertainment", status: "Completed" },
  { id: 8, name: "Grocery Store", type: "expense", amount: -95.40, date: "2025-02-07", category: "Food", status: "Completed" },
  { id: 9, name: "Gym Membership", type: "expense", amount: -49.99, date: "2025-02-06", category: "Health", status: "Pending" },
  { id: 10, name: "Stock Dividend", type: "income", amount: 320, date: "2025-02-05", category: "Investment", status: "Completed" },
  { id: 11, name: "Electric Bill", type: "expense", amount: -142, date: "2025-02-04", category: "Utilities", status: "Completed" },
  { id: 12, name: "Side Project", type: "income", amount: 1200, date: "2025-02-03", category: "Income", status: "Completed" },
];

const Transactions = () => {
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [search, setSearch] = useState("");

  const filtered = allTransactions.filter((tx) => {
    if (filter !== "all" && tx.type !== filter) return false;
    if (search && !tx.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
            <p className="text-sm text-muted-foreground mt-1">Track all your financial activity</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <div className="glass-card p-4 mb-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="flex gap-1 bg-muted rounded-lg p-1">
              {(["all", "income", "expense"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors capitalize ${
                    filter === f
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Transaction</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Category</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Date</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-medium text-foreground">{tx.name}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{tx.category}</span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{tx.date}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      tx.status === "Completed"
                        ? "bg-primary/10 text-primary"
                        : "bg-chart-amber/10 text-chart-amber"
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className={`px-5 py-3.5 text-sm font-mono font-medium text-right ${
                    tx.type === "income" ? "text-primary" : "text-foreground"
                  }`}>
                    {tx.type === "income" ? "+" : ""}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Transactions;
