/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import RefreshBtn from "@/components/common/RefreshBtn"; 

import { StatCards } from "./components/StatCards";
import { DashboardCharts } from "./components/DashboardCharts";
import { RecentAppointmentsTable } from "./components/RecentAppointmentsTable";
import { DashboardSkeleton } from "./components/DashboardSkeleton";
import { AlertTriangle } from "lucide-react";

const Dashboard = () => {
  const { role, name } = useSelector((state: any) => state.user);
  const isAdmin = role === "admin" || role === "owner";

  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
    }

    try {
      const res = await api.get("/dashboard/stats");
      setData(res.data.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load dashboard stats");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadInitialStats = async () => {
      await fetchStats(false);
    };

    void loadInitialStats();
  }, [fetchStats]);

  if (loading && !data) return <DashboardSkeleton isAdmin={isAdmin} />;

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight">Welcome, {name.split(' ')[0]}!</h1>
            <Badge variant="secondary" className="font-black text-[10px] uppercase tracking-widest px-2 py-0.5 bg-primary/10 text-primary border-primary/20">
              {role} mode
            </Badge>
          </div>
          <p className="text-muted-foreground italic text-sm">
            {isAdmin 
              ? "Here's an overview of the business performance and operational status."
              : "Here are your personal stats and upcoming schedule for today."}
          </p>
        </div>
        
        <RefreshBtn 
          onRefresh={fetchStats} 
          isLoading={loading} 
        />
      </header>

      {error && (
        <div className="p-4 mb-4 text-sm text-destructive bg-destructive/10 rounded-lg border border-destructive/20 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" /> {error}
        </div>
      )}

      {data && (
        <>
          <StatCards stats={data.stats} isAdmin={isAdmin} />

          <DashboardCharts stats={data.stats} isAdmin={isAdmin} />

          <Card className="shadow-sm border-primary/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-xl">
                  {isAdmin ? "Recent Activity Feed" : "Your Upcoming Agenda"}
                </CardTitle>
                <CardDescription>
                  {isAdmin 
                    ? "The most recently booked appointments across all staff members."
                    : "Your immediate next appointments and service requests."}
                </CardDescription>
              </div>
              <Badge variant="outline" className="flex gap-1.5 items-center animate-pulse py-1 px-3 bg-emerald-50 text-emerald-600 border-emerald-200">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-black uppercase">Live Updates</span>
              </Badge>
            </CardHeader>
            <CardContent>
              <RecentAppointmentsTable appointments={data.stats.appointments.recent} />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default Dashboard;