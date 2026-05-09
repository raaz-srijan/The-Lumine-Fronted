/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Calendar, Users, AlertTriangle,  CheckCircle2, Package } from "lucide-react";

export const StatCards = ({ stats, isAdmin }: { stats: any, isAdmin: boolean }) => (
  <div className={`grid gap-4 ${isAdmin ? 'md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'}`}>
    {/* Revenue Card */}
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
          {isAdmin ? 'Net Revenue' : 'Generated Value'}
        </CardTitle>
        <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
          <DollarSign className="h-4 w-4 text-emerald-600" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-black tracking-tight text-emerald-600">
          Rs.{stats.revenue.toLocaleString()}
        </div>
        <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1 mt-1 italic">
          {isAdmin ? 'Total business earnings' : 'Your direct contribution'}
        </p>
      </CardContent>
    </Card>
    
    {/* Appointment Status Card */}
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
          {isAdmin ? 'Total Bookings' : 'Today\'s Agenda'}
        </CardTitle>
        <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
          <Calendar className="h-4 w-4 text-blue-600" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-black tracking-tight">
          {isAdmin ? stats.appointments.total : stats.appointments.today}
        </div>
        <p className="text-[10px] text-muted-foreground font-medium mt-1">
          {isAdmin ? 'Confirmed appointments' : `${stats.appointments.total} total life-time sessions`}
        </p>
      </CardContent>
    </Card>

    {/* Performance/Workforce Card */}
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
          {isAdmin ? 'Workforce' : 'Completion Rate'}
        </CardTitle>
        <div className="h-8 w-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
          {isAdmin ? <Users className="h-4 w-4 text-indigo-600" /> : <CheckCircle2 className="h-4 w-4 text-indigo-600" />}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-black tracking-tight">
          {isAdmin ? stats.staff : `${stats.appointments.completionRate}%`}
        </div>
        <p className="text-[10px] text-muted-foreground font-medium mt-1">
          {isAdmin ? 'Verified active members' : `Based on ${stats.appointments.completed} finished tasks`}
        </p>
      </CardContent>
    </Card>
    
    <Card className={`border shadow-sm ${isAdmin && stats.inventory.lowStock > 0 ? "border-red-500/20 bg-red-500/5" : ""}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
          {isAdmin ? 'Inventory Risk' : 'Items Cataloged'}
        </CardTitle>
        <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${isAdmin && stats.inventory.lowStock > 0 ? "bg-red-500/10" : "bg-amber-500/10"}`}>
          {isAdmin ? (
            <AlertTriangle className={`h-4 w-4 ${stats.inventory.lowStock > 0 ? "text-red-600" : "text-amber-600"}`} />
          ) : (
            <Package className="h-4 w-4 text-amber-600" />
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-black tracking-tight ${isAdmin && stats.inventory.lowStock > 0 ? "text-red-600" : ""}`}>
          {isAdmin ? stats.inventory.lowStock : stats.inventory.managed}
        </div>
        <p className="text-[10px] text-muted-foreground font-medium mt-1">
          {isAdmin ? 'Critical stock alerts' : 'Inventory entries added by you'}
        </p>
      </CardContent>
    </Card>
  </div>
);
