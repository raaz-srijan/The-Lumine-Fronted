import { Shield, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const EmptyRoles = () => (
  <div className="col-span-full py-24 text-center bg-card rounded-xl border-2 border-dashed flex flex-col items-center">
    <div className="p-4 bg-muted rounded-full mb-4">
      <Shield className="w-10 h-10 text-muted-foreground" />
    </div>
    <h3 className="text-xl font-semibold">No Roles Found</h3>
    <p className="text-muted-foreground max-w-xs mx-auto">
      You haven't defined any user roles yet. Create one to start managing system access.
    </p>
    <Button className="mt-6">
      <Plus className="w-4 h-4 mr-2" />
      Create First Role
    </Button>
  </div>
);