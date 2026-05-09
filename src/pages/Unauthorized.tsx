import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

const Unauthorized = () => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-background text-foreground">
      <div className="flex flex-col items-center gap-6 max-w-md text-center p-8 border rounded-2xl shadow-sm bg-card">
        <div className="p-4 bg-destructive/10 rounded-full">
          <ShieldAlert className="w-12 h-12 text-destructive" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Access Denied</h1>
          <p className="text-muted-foreground">
            You don't have permission to access this page. Please contact your administrator if you believe this is an error.
          </p>
        </div>
        <div className="flex gap-4 w-full">
          <Button asChild className="flex-1" variant="outline">
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
          <Button asChild className="flex-1">
            <Link to="/login">Sign In Again</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
