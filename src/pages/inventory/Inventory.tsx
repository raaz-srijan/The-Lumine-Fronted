/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState, useEffect, useCallback } from "react";
import api from "../../lib/axios";
import { toast } from "sonner";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import RefreshBtn from "@/components/common/RefreshBtn";
import Pagination from "@/components/common/Pagination";

// Sub-components
import { InventoryStats } from "./components/InventoryStats";
import AddItem from "./components/AddItem";
import { InventoryFilters } from "./components/InventoryFilters";
import { InventoryTable } from "./components/InventoryTable";

const InventoryPage = () => {
  const [items, setItems] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockStatus, setStockStatus] = useState("all");

  const fetchStats = async () => {
    try {
      const res = await api.get("/inventory/get-stats");
      setStats(res.data.data);
    } catch (err) {
      console.error("Failed to fetch inventory stats", err);
    }
  };

  const loadInventory = useCallback(async (page = currentPage) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "5",
        sort: sortBy,
        order: sortOrder,
      });

      if (search) params.append("search", search);
      if (categoryFilter !== "all") params.append("category", categoryFilter);
      if (stockStatus === "low") params.append("lowStock", "true");

      const res = await api.get(`/inventory?${params.toString()}`);
      setItems(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
      void fetchStats();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error fetching inventory");
    } finally {
      setLoading(false);
    }
  }, [currentPage, sortBy, sortOrder, search, categoryFilter, stockStatus]);

  useEffect(() => {
    api.get("/category").then(res => setCategories(res.data.data || []));
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => loadInventory(1), 300);
    return () => clearTimeout(handler);
  }, [search, sortBy, sortOrder, categoryFilter, stockStatus, loadInventory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-emerald-600">Inventory Management</h1>
          <p className="text-muted-foreground italic text-sm">Monitor stock levels and manage product availability.</p>
        </div>
        <div className="flex items-center gap-2">
          <RefreshBtn onRefresh={() => loadInventory()} isLoading={loading} />
          <AddItem onRefresh={loadInventory}/>
        </div>
      </div>

      <InventoryStats stats={stats} />

      <InventoryFilters 
        search={search} setSearch={setSearch}
        category={categoryFilter} setCategory={setCategoryFilter}
        stock={stockStatus} setStock={setStockStatus}
        categories={categories}
        onSort={setSortBy}
      />

      <Card className="shadow-sm">
        <CardContent className="p-0">
          <InventoryTable 
            items={items} 
            loading={loading} 
            sortBy={sortBy} 
            onSort={(field: string) => {
              if (sortBy === field) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
              else { setSortBy(field); setSortOrder("desc"); }
            }}
            onRefresh={loadInventory}
          />
        </CardContent>
        <CardFooter className="flex items-center justify-between py-4 border-t">
          <div className="text-xs text-muted-foreground italic">
            {loading ? "Updating..." : `Showing ${items.length} products`}
          </div>
          {!loading && items.length > 0 && (
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default InventoryPage;