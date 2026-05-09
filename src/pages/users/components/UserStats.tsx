import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Users as UsersIcon, UserLock, ShieldCheck } from "lucide-react";

interface UserStatsProps {
  loading: boolean;
  totalCount: number;
  pendingCount: number;
}

export const UserStats = ({ loading, totalCount, pendingCount }: UserStatsProps) => (
  <div className="grid gap-4 md:grid-cols-3">
    {/* Total Staff - Standard Theme Neutral */}
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
        <UsersIcon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {loading ? <Skeleton className="h-8 w-12" /> : totalCount}
        </div>
      </CardContent>
    </Card>

    {/* Pending Access - Using Shadcn 'Accent' variables for a native look */}
    <Card 
      className={
        pendingCount > 0 
          ? "border-orange-500/50 bg-orange-500/5 dark:bg-orange-500/10" 
          : ""
      }
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Pending Access</CardTitle>
        <UserLock 
          className={`h-4 w-4 ${
            pendingCount > 0 ? "text-orange-500" : "text-muted-foreground"
          }`} 
        />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${pendingCount > 0 ? "text-orange-600 dark:text-orange-400" : ""}`}>
          {loading ? <Skeleton className="h-8 w-12" /> : pendingCount}
        </div>
        {pendingCount > 0 && (
          <p className="text-[10px] text-orange-600/80 dark:text-orange-400/80 font-medium mt-1">
            Requires action
          </p>
        )}
      </CardContent>
    </Card>

    {/* Security Enforcement - Using Shadcn 'Primary' or Emerald for Success */}
    <Card className="border-emerald-500/20 bg-emerald-500/5">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Security Enforcement</CardTitle>
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-500">
          Active
        </div>
      </CardContent>
    </Card>
  </div>
);