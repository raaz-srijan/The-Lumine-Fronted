/* eslint-disable @typescript-eslint/no-explicit-any */
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import EditItem from "./EditItem";
import DeleteItem from "./DeleteItem";
import { Box } from "lucide-react";

export const InventoryTable = ({ items, loading, onSort, onRefresh }: any) => {
  if (!loading && items.length === 0) {
    return <div className="h-48 flex flex-col items-center justify-center text-muted-foreground gap-2">
      <Box className="w-8 h-8 opacity-20" />
      <p className="italic text-sm">No products found in the current registry.</p>
    </div>;
  }

  return (
    <Table>
      <TableHeader className="bg-muted/40">
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-[120px] pl-6 font-semibold py-4">SKU / ID</TableHead>
          <TableHead className="cursor-pointer font-semibold py-4" onClick={() => onSort("productName")}>Product Identity</TableHead>
          <TableHead className="font-semibold py-4">Category</TableHead>
          <TableHead className="cursor-pointer font-semibold py-4" onClick={() => onSort("price")}>Price (Rs.)</TableHead>
          <TableHead className="cursor-pointer font-semibold py-4" onClick={() => onSort("stock")}>Units</TableHead>
          <TableHead className="font-semibold py-4">Availability</TableHead>
          <TableHead className="text-right pr-6 font-semibold py-4">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell className="pl-6"><Skeleton className="h-5 w-16" /></TableCell>
              <TableCell><Skeleton className="h-5 w-40" /></TableCell>
              <TableCell><Skeleton className="h-5 w-24" /></TableCell>
              <TableCell><Skeleton className="h-5 w-20" /></TableCell>
              <TableCell><Skeleton className="h-5 w-16" /></TableCell>
              <TableCell><Skeleton className="h-5 w-24" /></TableCell>
              <TableCell className="text-right pr-6"><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
            </TableRow>
          ))
        ) : (
          items.map((item: any) => (
            <TableRow key={item._id} className="group hover:bg-primary/[0.02] transition-colors border-l-4 border-l-transparent hover:border-l-primary">
              <TableCell className="pl-6 py-5 font-mono text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">
                {item.productId}
              </TableCell>
              <TableCell className="py-5">
                <div className="flex flex-col">
                  <span className="font-bold text-sm tracking-tight capitalize group-hover:text-primary transition-colors">{item.name}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">{item.itemSize || 1} {item.unit} per unit</span>
                </div>
              </TableCell>
              <TableCell className="py-5">
                <span className="text-xs font-medium text-muted-foreground capitalize">{item.category?.name || "Uncategorized"}</span>
              </TableCell>
              <TableCell className="py-5 text-sm font-black text-foreground">
                Rs. {item.price.toLocaleString()}
              </TableCell>
              <TableCell className="py-5">
                 <div className="flex flex-col gap-0.5">
                    <span className={`text-sm font-bold ${item.stock <= (item.minStock || 5) ? 'text-destructive animate-pulse' : 'text-primary'}`}>
                      {item.stock}
                    </span>
                    {item.stock <= (item.minStock || 5) && (
                       <span className="text-[9px] font-black uppercase text-destructive tracking-tighter">Low Stock</span>
                    )}
                 </div>
              </TableCell>
              <TableCell className="py-5">
                {item.isAvailable ? (
                   <div className="flex items-center gap-1.5 text-emerald-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-wider">Active</span>
                   </div>
                ) : (
                   <div className="flex items-center gap-1.5 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
                      <span className="text-[10px] font-black uppercase tracking-wider opacity-60">Suspended</span>
                   </div>
                )}
              </TableCell>
              <TableCell className="text-right pr-6 py-5">
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <EditItem itemId={item._id} onRefresh={onRefresh}/>
                  <DeleteItem itemId={item._id} itemName={item.name} onRefresh={onRefresh}/>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
