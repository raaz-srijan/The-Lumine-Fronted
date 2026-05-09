import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, CheckCircle2, Clock, DollarSign } from "lucide-react";

interface AppointmentStatsProps {
  stats: {
    total: number;
    pending: number;
    completed: number;
    cancelled: number;
    totalRevenue: number;
  } | null;
}

export const AppointmentStats = ({ stats }: AppointmentStatsProps) => {
  const cards = [
    {
      title: "Total Bookings",
      value: stats?.total || 0,
      icon: Calendar,
      description: "Lifetime scheduled sessions",
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Pending Sessions",
      value: stats?.pending || 0,
      icon: Clock,
      description: "Awaiting service delivery",
      color: "text-amber-600",
      bgColor: "bg-amber-500/10",
    },
    {
      title: "Completed",
      value: stats?.completed || 0,
      icon: CheckCircle2,
      description: "Successfully finished tasks",
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "Total Revenue",
      value: `Rs.${(stats?.totalRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
      description: "Total earnings from paid sessions",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, idx) => (
        <Card key={idx} className="border-none shadow-sm bg-background/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`h-8 w-8 rounded-lg ${card.bgColor} flex items-center justify-center`}>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black tracking-tight ${card.color}`}>
              {card.value}
            </div>
            <p className="text-[10px] text-muted-foreground font-medium mt-1 italic">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
