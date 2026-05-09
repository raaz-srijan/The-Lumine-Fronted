/* eslint-disable @typescript-eslint/no-explicit-any */
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  Filler,
} from 'chart.js';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, PieChart, Users, Star } from "lucide-react";
import { format } from "date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

export const DashboardCharts = ({ stats, isAdmin }: { stats: any; isAdmin: boolean }) => {
  const { appointments } = stats;

  // Revenue Trend Data
  const revenueData = {
    labels: appointments.weeklyRevenue.map((d: any) => format(new Date(d._id), "MMM dd")),
    datasets: [{
      label: "Revenue (Rs.)",
      data: appointments.weeklyRevenue.map((d: any) => d.amount),
      borderColor: "#10b981", // emerald-500
      backgroundColor: "rgba(16, 185, 129, 0.1)",
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#10b981",
      pointBorderColor: "#fff",
      pointHoverRadius: 6,
    }],
  };

  // Status Distribution Data
  const statusData = {
    labels: appointments.statusDistribution.map((d: any) => d._id.charAt(0).toUpperCase() + d._id.slice(1)),
    datasets: [{
      data: appointments.statusDistribution.map((d: any) => d.count),
      backgroundColor: ["#10b981", "#3b82f6", "#ef4444", "#f59e0b"], // emerald, blue, red, amber
      hoverOffset: 10,
      borderWidth: 0,
    }],
  };

  // Staff Performance Data (Admin Only)
  const staffPerformanceData = isAdmin && appointments.staffPerformance ? {
    labels: appointments.staffPerformance.map((s: any) => s.name.split(' ')[0]),
    datasets: [{
      label: "Total Revenue",
      data: appointments.staffPerformance.map((s: any) => s.totalRevenue),
      backgroundColor: "rgba(16, 185, 129, 0.8)",
      borderRadius: 6,
    }],
  } : null;

  // Top Services Data (Staff Only)
  const topServicesData = !isAdmin && appointments.topServices ? {
    labels: appointments.topServices.map((s: any) => s._id),
    datasets: [{
      label: "Bookings",
      data: appointments.topServices.map((s: any) => s.count),
      backgroundColor: "rgba(59, 130, 246, 0.8)",
      borderRadius: 6,
    }],
  } : null;

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: false,
        },
        ticks: {
          font: { size: 10 },
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: { size: 10 },
        }
      }
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
      {/* Revenue Trends */}
      <Card className="col-span-4 border-none shadow-xl shadow-emerald-500/5 bg-background/50 ">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
            <TrendingUp className="h-5 w-5 text-emerald-500" /> Revenue Flow
          </CardTitle>
          <CardDescription className="text-xs italic">Financial performance over the last 7 active days.</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] px-6 pb-6">
          <Line data={revenueData} options={commonOptions} />
        </CardContent>
      </Card>

      {/* Appointment Status Distribution */}
      <Card className="col-span-3 border-none shadow-xl shadow-blue-500/5 bg-background/50 ">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
            <PieChart className="h-5 w-5 text-blue-500" /> Session Health
          </CardTitle>
          <CardDescription className="text-xs italic">Breakdown of all appointment statuses.</CardDescription>
        </CardHeader>
        <CardContent className="h-[250px] flex items-center justify-center">
          <Doughnut 
            data={statusData} 
            options={{ 
              responsive: true, 
              maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10, family: 'Inter' } } } }
            }} 
          />
        </CardContent>
      </Card>

      {/* Conditional Charts */}
      {isAdmin && staffPerformanceData && (
        <Card className="col-span-full border-none shadow-xl shadow-primary/5 bg-background/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
              <Users className="h-5 w-5 text-emerald-500" /> Elite Performers
            </CardTitle>
            <CardDescription className="text-xs italic">Top 5 staff members by revenue contribution.</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px]">
            <Bar data={staffPerformanceData} options={commonOptions} />
          </CardContent>
        </Card>
      )}

      {!isAdmin && topServicesData && (
        <Card className="col-span-full border-none shadow-xl shadow-primary/5 bg-background/50 ">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
              <Star className="h-5 w-5 text-blue-500" /> Your Signature Services
            </CardTitle>
            <CardDescription className="text-xs italic">Services you are most frequently booked for.</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px]">
            <Bar data={topServicesData} options={commonOptions} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};