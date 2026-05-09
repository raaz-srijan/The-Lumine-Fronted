/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, ShieldPlus, Plus } from "lucide-react";
import api from "@/lib/axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";

interface Permission {
  _id: string;
  name: string;
}

interface AddRoleProps {
  onRefresh: () => void;
}

const AddRole = ({ onRefresh }: AddRoleProps) => {
  const [formData, setFormData] = useState({
    name: "",
    permissions: [] as string[],
  });

  const [permData, setPermData] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchPermissions = async () => {
    setLoading(true);
    try {
      const res = await api.get("/permissions?limit=1000"); // Fetch all permissions
      setPermData(res.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to fetch permissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchPermissions();
    }
  }, [isOpen]);

  const handlePermissionChange = (permId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, permId]
        : prev.permissions.filter((id) => id !== permId),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return toast.error("Please provide a role name");
    
    setIsSubmitting(true);
    try {
      const res = await api.post("/roles/add", formData);
      toast.success(res.data.message || "Role created successfully");
      setFormData({ name: "", permissions: [] });
      setIsOpen(false);
      onRefresh();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Group permissions by their group name
  const groupedPermissions = permData.reduce((acc, perm: any) => {
    const group = perm.group || "Other";
    if (!acc[group]) acc[group] = [];
    acc[group].push(perm);
    return acc;
  }, {} as Record<string, Permission[]>);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Create Role
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <ShieldPlus className="w-6 h-6 text-primary" />
            <DialogTitle className="text-2xl font-bold">New Security Role</DialogTitle>
          </div>
          <DialogDescription>
            Define a unique role name and assign granular permissions grouped by category.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-semibold">Role Identity Name</Label>
            <Input
              id="name"
              placeholder="e.g. System Administrator, Content Manager"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-muted/30"
            />
          </div>

          <Separator />

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Label className="text-base font-bold">Assign Permissions</Label>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
                {formData.permissions.length} Selected
              </div>
            </div>
            
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            ) : (
              <div className="space-y-8">
                {Object.entries(groupedPermissions).map(([group, permissions]) => (
                  <div key={group} className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary/80 border-l-2 border-primary pl-2 mb-4">
                      {group}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {permissions.map((perm) => (
                        <div
                          key={perm._id}
                          className={`flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                            formData.permissions.includes(perm._id) 
                              ? "bg-primary/5 border-primary/40 ring-1 ring-primary/40" 
                              : "bg-card hover:bg-accent/50"
                          }`}
                          onClick={() => handlePermissionChange(perm._id, !formData.permissions.includes(perm._id))}
                        >
                          <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors ${
                            formData.permissions.includes(perm._id) ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground"
                          }`}>
                            {formData.permissions.includes(perm._id) && <Plus className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <Label
                            className="flex-1 text-sm font-medium cursor-pointer capitalize"
                          >
                            {perm.name.replace(/-/g, " ")}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <DialogFooter className="border-t pt-6 gap-2">
            <Button variant="outline" type="button" onClick={() => setIsOpen(false)} disabled={isSubmitting}>
              Discard
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Role
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddRole;