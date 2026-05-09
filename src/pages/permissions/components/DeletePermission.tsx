/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface DeletePermissionProps {
  permissionId: string;
  permissionName: string;
  onRefresh: () => void;
}

const DeletePermission = ({ permissionId, permissionName, onRefresh }: DeletePermissionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      // Dynamic route with the actual ID
      const res = await api.delete(`/permissions/${permissionId}`);
      toast.success(res.data.message || "Permission removed successfully");
      
      setIsOpen(false);
      onRefresh(); // Trigger parent list update
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete permission");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
        onClick={() => setIsOpen(true)}
      >
        <Trash2 className="w-4 h-4" />
      </Button>

      <ConfirmDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={handleDelete}
        loading={loading}
        variant="destructive"
        title="Delete Permission?"
        description={`Are you sure you want to remove "${permissionName.replace(/-/g, " ")}"? This action cannot be undone and may affect roles using this permission.`}
        confirmText="Delete"
      />
    </>
  );
};

export default DeletePermission;