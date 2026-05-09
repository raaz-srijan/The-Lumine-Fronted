/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import api from "../../../lib/axios";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Check, Loader2, Package, Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CompleteAppointmentDialogProps {
  appointment: any;
  onSuccess: () => void;
}

export const CompleteAppointmentDialog = ({ appointment, onSuccess }: CompleteAppointmentDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inventory, setInventory] = useState<any[]>([]);
  const [usedItems, setUsedItems] = useState<{ productId: string; quantityUsed: number }[]>([]);

  useEffect(() => {
    if (isOpen) {
      api.get("/inventory?limit=100").then((res) => setInventory(res.data.data || []));
    }
  }, [isOpen]);

  const addUsageField = () => {
    setUsedItems([...usedItems, { productId: "", quantityUsed: 0 }]);
  };

  const removeUsageField = (index: number) => {
    setUsedItems(usedItems.filter((_, i) => i !== index));
  };

  const handleUsageChange = (index: number, field: string, value: any) => {
    const updated = [...usedItems];
    updated[index] = { ...updated[index], [field]: value };
    setUsedItems(updated);
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      await api.put(`/appointments/${appointment._id}/update`, {
        status: "completed",
        paymentStatus: "paid",
        usedItems: usedItems.filter(item => item.productId && item.quantityUsed > 0)
      });
      toast.success("Session finalized and inventory adjusted!");
      onSuccess();
      setIsOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to complete appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="h-8 border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700">
          <Check className="w-3.5 h-3.5 mr-1.5" />
          Complete
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black uppercase tracking-tight">Finalize Session</DialogTitle>
          <DialogDescription className="text-xs italic">
            Logging product usage for {appointment.customerName}'s visit.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Package className="w-3.5 h-3.5" />
                Inventory Consumed
              </Label>
              <Button type="button" variant="ghost" size="sm" onClick={addUsageField} className="h-7 text-[10px] font-bold uppercase tracking-wider text-primary">
                <Plus className="w-3 h-3 mr-1" /> Add Product
              </Button>
            </div>

            <ScrollArea className="max-h-[300px] pr-4">
              <div className="space-y-3">
                {usedItems.length === 0 ? (
                  <p className="text-center py-8 text-xs text-muted-foreground italic bg-muted/30 rounded-lg border border-dashed">
                    No products logged. Click "Add Product" if any were used.
                  </p>
                ) : (
                  usedItems.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-end group animate-in fade-in slide-in-from-top-1">
                      <div className="flex-1 space-y-1.5">
                        <Select
                          value={item.productId}
                          onValueChange={(val) => handleUsageChange(idx, "productId", val)}
                        >
                          <SelectTrigger className="h-9 bg-muted/30 border-none text-xs">
                            <SelectValue placeholder="Select product..." />
                          </SelectTrigger>
                          <SelectContent>
                            {inventory.map((inv) => (
                              <SelectItem key={inv._id} value={inv._id} disabled={inv.stock <= 0}>
                                {inv.name} ({inv.unitDefinition.unit} {inv.stock > 0 ? `| ${inv.stock} left` : "| OUT"})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="w-24 space-y-1.5">
                        <Input
                          type="number"
                          placeholder="Qty"
                          className="h-9 bg-muted/30 border-none text-xs"
                          value={item.quantityUsed || ""}
                          onChange={(e) => handleUsageChange(idx, "quantityUsed", Number(e.target.value))}
                        />
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeUsageField(idx)}
                        className="h-9 w-9 text-destructive opacity-50 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => setIsOpen(false)} className="font-bold uppercase tracking-widest text-[10px]">
            Cancel
          </Button>
          <Button 
            onClick={handleComplete} 
            disabled={loading}
            className="min-w-[140px] bg-emerald-600 hover:bg-emerald-700 font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-500/20"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Finalize & Deduct"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
