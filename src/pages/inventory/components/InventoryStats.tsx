import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, AlertTriangle, DollarSign, Activity } from "lucide-react";

interface InventoryStatsProps {
  stats: {
    totalItems: number;
    totalStockValue: number;
    lowStockAlerts: number;
    outOfStock: number;
  } | null;
}

export const InventoryStats = ({ stats }: InventoryStatsProps) => {
  const statCards = [
    {
      title: "Total Products",
      value: stats?.totalItems || 0,
      icon: Package,
      description: "Unique SKUs in catalog",
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Low Stock Alerts",
      value: stats?.lowStockAlerts || 0,
      icon: AlertTriangle,
      description: "Items below minimum level",
      color: (stats?.lowStockAlerts || 0) > 0 ? "text-destructive" : "text-muted-foreground",
      bgColor: (stats?.lowStockAlerts || 0) > 0 ? "bg-destructive/10 border-destructive/20" : "bg-muted/10",
    },
    {
      title: "Total Inventory Value",
      value: `Rs.${(stats?.totalStockValue || 0).toLocaleString()}`,
      icon: DollarSign,
      description: "Current stock asset value",
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "Out of Stock",
      value: stats?.outOfStock || 0,
      icon: Activity,
      description: "Items requiring immediate restock",
      color: (stats?.outOfStock || 0) > 0 ? "text-orange-600" : "text-muted-foreground",
      bgColor: (stats?.outOfStock || 0) > 0 ? "bg-orange-500/10" : "bg-muted/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, idx) => (
        <Card key={idx} className={`shadow-sm border-none bg-background/50 backdrop-blur-sm ${stat.bgColor || ""}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black tracking-tight ${stat.color}`}>
              {stat.value}
            </div>
            <p className="text-[10px] text-muted-foreground mt-1 italic">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};