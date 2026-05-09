/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, KeyRound, Plus } from "lucide-react";
import api from "@/lib/axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const AddPermissions = ({ onRefresh }: { onRefresh?: () => void }) => {
  const [formData, setFormData] = useState({
    name: "",
    group: "",
  });

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.group.trim()) {
      return toast.error("Please fill all the required fields");
    }

    setLoading(true);
    try {
      const res = await api.post("/permissions/add", formData);
      toast.success(res.data?.message || "Permission created successfully");
      
      setFormData({ name: "", group: "" });
      setIsOpen(false);
      
      if (onRefresh) onRefresh();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create permission");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border">
          <Plus className="w-4 h-4 mr-2" />
          Add Permission
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <KeyRound className="w-5 h-5 text-amber-600" />
            </div>
            <DialogTitle>Register Permission</DialogTitle>
          </div>
          <DialogDescription>
            Create a new system capability. Use kebab-case for names (e.g., "edit-users").
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="perm-name" className="text-xs font-bold uppercase tracking-wider">
              Permission Name
            </Label>
            <Input
              id="perm-name"
              placeholder="e.g. delete-inventory"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
              className="bg-muted/30"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="perm-group" className="text-xs font-bold uppercase tracking-wider">
              Functional Group
            </Label>
            <Input
              id="perm-group"
              placeholder="e.g. Inventory, Billing, Staff"
              value={formData.group}
              onChange={(e) => setFormData({ ...formData, group: e.target.value })}
              className="bg-muted/30"
            />
          </div>

          <DialogFooter className="pt-4">
            <Button 
              variant="ghost" 
              type="button" 
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Save Permission"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPermissions;