/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { 
  Plus, 
  Loader2, 
  Package, 
  Box,
  CircleDollarSign,
  Info
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const AddItem = ({ onRefresh }: { onRefresh: () => void }) => {
  const { id: userId } = useSelector((state: any) => state.user);
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);
  
  const [formData, setFormData] = useState({
    productId: "",
    productName: "",
    price: 0,
    stock: 0,
    physicalQuantity: 0,
    itemSize: 1,
    unit: "pcs",
    category: "",
    isAvailable: true,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const fetchCats = async () => {
        try {
          const res = await api.get("/category");
          setCategories(res.data.data || []);
        } catch {
          console.error("Failed to fetch categories");
        }
      };
      fetchCats();
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const val = e.target.type === 'number' ? Number(value) : value;
    
    setFormData((prev) => {
      const updated = { ...prev, [name]: val };
      
      // Auto-calculate stock if physicalQuantity or itemSize changes
      if (name === "physicalQuantity" || name === "itemSize") {
        updated.stock = (Number(updated.physicalQuantity) || 0) * (Number(updated.itemSize) || 1);
      } else if (name === "stock") {
        updated.physicalQuantity = (Number(updated.stock) || 0) / (Number(updated.itemSize) || 1);
      }
      
      return updated;
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData, addedBy: userId };
      await api.post("/inventory/add", payload);
      
      toast.success("Item added successfully");
      setIsOpen(false);
      onRefresh();
      setFormData({
        productId: "", productName: "", price: 0, stock: 0, 
        physicalQuantity: 0, itemSize: 1, unit: "pcs", 
        category: "", isAvailable: true
      });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to add item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Package className="w-6 h-6 text-primary" />
            Stock Inventory
          </DialogTitle>
          <DialogDescription>
            Register new stock assets. Total units are calculated based on physical count × item size.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="productId" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Product ID / SKU</Label>
              <Input 
                id="productId"
                name="productId" 
                required 
                placeholder="e.g. SK-101" 
                onChange={handleChange} 
                value={formData.productId} 
                className="bg-muted/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="productName" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Display Name</Label>
              <Input 
                id="productName"
                name="productName" 
                required 
                placeholder="Product Name" 
                onChange={handleChange} 
                value={formData.productName} 
                className="bg-muted/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <CircleDollarSign className="w-3 h-3" /> Price (Rs.)
              </Label>
              <Input 
                id="price"
                type="number" 
                name="price" 
                required 
                placeholder="0.00" 
                onChange={handleChange} 
                value={formData.price} 
                className="bg-muted/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unit" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Measurement Unit</Label>
              <Select 
                value={formData.unit} 
                onValueChange={(val) => handleSelectChange("unit", val)}
                required
              >
                <SelectTrigger id="unit" className="bg-muted/30">
                  <SelectValue placeholder="Unit" />
                </SelectTrigger>
                <SelectContent>
                  {["ml", "oz", "pcs", "box", "bottle"].map((u) => (
                    <SelectItem key={u} value={u} className="capitalize">
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category Mapping</Label>
              <Select 
                value={formData.category} 
                onValueChange={(val) => handleSelectChange("category", val)}
                required
              >
                <SelectTrigger id="category" className="bg-muted/30">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat._id} value={cat.name}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 rounded-xl border bg-muted/20 space-y-4">
             <div className="flex items-center gap-2 text-primary">
                <Box className="w-4 h-4" />
                <h4 className="text-sm font-bold uppercase tracking-widest">Quantities & Sizing</h4>
             </div>
             
             <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                   <Label htmlFor="physicalQuantity" className="text-[10px] font-bold opacity-70">PHYSICAL COUNT</Label>
                   <Input 
                     id="physicalQuantity" 
                     type="number" 
                     name="physicalQuantity" 
                     value={formData.physicalQuantity} 
                     onChange={handleChange}
                     className="bg-background"
                   />
                </div>
                <div className="space-y-1.5">
                   <Label htmlFor="itemSize" className="text-[10px] font-bold opacity-70">SIZE (PER UNIT)</Label>
                   <Input 
                     id="itemSize" 
                     type="number" 
                     name="itemSize" 
                     value={formData.itemSize} 
                     onChange={handleChange}
                     className="bg-background"
                   />
                </div>
                <div className="space-y-1.5">
                   <Label htmlFor="stock" className="text-[10px] font-bold opacity-70">TOTAL STOCK</Label>
                   <Input 
                     id="stock" 
                     type="number" 
                     name="stock" 
                     value={formData.stock} 
                     onChange={handleChange}
                     className="bg-primary/5 border-primary/20 font-bold text-primary"
                   />
                </div>
             </div>
             <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Info className="w-3 h-3" /> Auto-calculated: Physical Count × Item Size = Total Stock Units.
             </p>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-primary/10 bg-primary/[0.02]">
             <div className="space-y-0.5">
                <Label className="text-sm font-bold tracking-tight">Active Availability</Label>
                <p className="text-[10px] text-muted-foreground italic">Mark as available for selection in appointments.</p>
             </div>
             <Switch 
               checked={formData.isAvailable} 
               onCheckedChange={(checked) => setFormData(p => ({ ...p, isAvailable: checked }))} 
             />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              type="button" 
              variant="ghost" 
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Discard
            </Button>
            <Button type="submit" disabled={loading} className="px-8">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Commit to Inventory"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddItem;