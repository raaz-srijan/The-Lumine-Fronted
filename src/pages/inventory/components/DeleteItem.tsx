/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import api from "@/lib/axios";

import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface DeleteItemProps {
  itemId: string;
  itemName: string;
  onRefresh: () => void;
}

const DeleteItem = ({ itemId, itemName, onRefresh }: DeleteItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await api.delete(`/inventory/${itemId}`);
      toast.success(res.data?.message || "Item removed from inventory");
      
      setIsOpen(false);
      onRefresh();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        onClick={() => setIsOpen(true)}
      >
        <Trash2 className="h-4 w-4" />
      </Button>

      <ConfirmDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={handleDelete}
        loading={loading}
        variant="destructive"
        title="Delete Inventory Item?"
        description={`You are about to delete "${itemName}". This will permanently remove the item and all its stock history from the system. This action cannot be undone.`}
        confirmText="Permanently Delete"
      />
    </>
  );
};

export default DeleteItem;