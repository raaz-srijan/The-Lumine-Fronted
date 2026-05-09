/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { Loader2, Edit3, Save, Package, Tag, Layers } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

interface EditItemProps {
  itemId: string;
  onRefresh: () => void;
}

const EditItem = ({ itemId, onRefresh }: EditItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    productId: "",
    productName: "",
    price: "",
    stock: "",
    itemSize: "",
    unit: "",
    category: "",
    isAvailable: true,
  });

  // 1. Stable Fetch Function
  const fetchData = useCallback(async () => {
    if (!itemId) return;
    setLoading(true);
    try {
      const [itemRes, catRes] = await Promise.all([
        api.get(`/inventory/${itemId}`),
        api.get("/category")
      ]);
      
      const item = itemRes.data.data;
      setCategories(catRes.data.data || []);
      
      setFormData({
        productId: item.productId || "",
        productName: item.name || "",
        price: item.price || "",
        stock: item.stock || "0",
        itemSize: item.itemSize || "1",
        unit: item.unit || "pcs",
        category: item.category?.name || item.category || "",
        isAvailable: item.isAvailable ?? true,
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to load data");
      setIsOpen(false);
    } finally {
      setLoading(false);
    }
  }, [itemId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isOpen) fetchData();
  }, [isOpen, fetchData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Ensure numeric fields are sent as numbers if possible, but backend casts them anyway
      const res = await api.put(`/inventory/${itemId}`, formData);
      toast.success(res.data?.message || "Item updated successfully");
      setIsOpen(false);
      onRefresh();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-blue-600">
          <Edit3 className="h-4 w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Edit3 className="w-5 h-5 text-blue-500" />
            Edit Product Detail
          </DialogTitle>
          <DialogDescription>
            Modify inventory records. Calculated fields like Total Stock will update based on physical count.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground mt-2">Retrieving item details...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 py-4">
            {/* Identity Group */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="productId" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">SKU / Product ID</Label>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                  <Input
                    id="productId"
                    value={formData.productId}
                    onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                    className="pl-9 bg-muted/30 font-mono text-sm"
                    placeholder="E.g. PROD-001"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(val) => setFormData({ ...formData, category: val })}
                >
                  <SelectTrigger className="bg-muted/30">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat: any) => (
                      <SelectItem key={cat._id} value={cat.name}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="productName" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Product Name</Label>
              <Input
                id="productName"
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                className="font-medium"
                required
              />
            </div>

            {/* Pricing & Stock Group */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Price (Rs.)</Label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="pl-9 font-bold"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Physical Count</Label>
                <Input
                  id="stock"
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="font-bold text-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="itemSize" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Size/Pack</Label>
                <Input
                  id="itemSize"
                  type="number"
                  value={formData.itemSize}
                  onChange={(e) => setFormData({ ...formData, itemSize: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Unit & Availability */}
            <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl border border-border/50">
               <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="unit" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Measurement Unit</Label>
                    <Layers className="w-3 h-3 text-muted-foreground/40" />
                  </div>
                  <Select 
                    value={formData.unit} 
                    onValueChange={(val) => setFormData({ ...formData, unit: val })}
                  >
                    <SelectTrigger className="w-32 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["ml", "oz", "pcs", "box", "bottle"].map(u => (
                        <SelectItem key={u} value={u} className="text-xs uppercase">{u}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
               </div>

               <div className="flex flex-col items-end gap-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</Label>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${formData.isAvailable ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {formData.isAvailable ? 'Available' : 'Out of Stock'}
                    </span>
                    <Switch 
                      checked={formData.isAvailable}
                      onCheckedChange={(val) => setFormData({ ...formData, isAvailable: val })}
                    />
                  </div>
               </div>
            </div>

            <DialogFooter className="pt-4 gap-2">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setIsOpen(false)}
                disabled={submitting}
                className="hover:bg-muted"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting} className="min-w-[120px] shadow-lg shadow-primary/20">
                {submitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                Update Item
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EditItem;