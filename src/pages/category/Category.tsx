import { useEffect, useState, useCallback } from "react";
import api from "../../lib/axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Search, 
  Edit, 
  Trash2,
  FolderOpen,
} from "lucide-react";
import RefreshBtn from "@/components/common/RefreshBtn"; 
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import AddCategory from "./components/AddCategory";
import Pagination from "@/components/common/Pagination";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { toast } from "sonner";

interface ICategory {
  _id: string;
  name: string;
  description?: string;
}

const Category = () => {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchCategories = useCallback(async (page = currentPage, search = searchTerm) => {
    try {
      setLoading(true);
      const res = await api.get(`/category?page=${page}&limit=8&search=${search}`);
      setCategories(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch {
      toast.error("Failed to sync category registry");
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCategories(1, searchTerm);
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, fetchCategories]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchCategories(page, searchTerm);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await api.delete(`/category/${deleteId}`);
      toast.success("Category archived successfully");
      fetchCategories();
    } catch {
      toast.error("Delete operation failed");
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product Categories</h1>
          <p className="text-muted-foreground font-medium">
            Define and organize the structural hierarchy of your inventory.
          </p>
        </div>
        <div className="flex items-center gap-2">
           <RefreshBtn 
             onRefresh={() => fetchCategories()} 
             isLoading={loading} 
           />
           <AddCategory onRefresh={fetchCategories}/>
        </div>
      </div>

      <Card className="shadow-sm overflow-hidden border-muted">
        <CardHeader className="pb-4 border-b bg-muted/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold">
                Structural Directory
              </CardTitle>
              <CardDescription>Browse and manage the organizational nodes of your catalog.</CardDescription>
            </div>
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Find category by name..."
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-none border-none">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="w-[80px] py-4">ID</TableHead>
                  <TableHead className="font-bold">Category Identity</TableHead>
                  <TableHead className="hidden md:table-cell">Description</TableHead>
                  <TableHead className="text-right py-4">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-5 w-12" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                      <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-full" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="h-5 w-8 ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : categories.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-48 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="p-3 bg-muted rounded-full">
                          <FolderOpen className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold text-lg">No Results Found</p>
                          <p className="text-muted-foreground text-sm max-w-[250px] mx-auto">
                            We couldn't find any categories matching "{searchTerm}". Try refining your search.
                          </p>
                        </div>
                        {searchTerm && (
                          <Button variant="outline" size="sm" onClick={() => setSearchTerm("")} className="mt-2">
                            Clear Filters
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  categories.map((item) => (
                    <TableRow key={item._id} className="group hover:bg-muted/30 transition-colors">
                      <TableCell className="text-[10px] font-mono text-muted-foreground py-4">
                        #{item._id.slice(-4).toUpperCase()}
                      </TableCell>
                      <TableCell className="py-4">
                        <span className="font-bold capitalize">{item.name}</span>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground py-4 italic">
                        {item.description || "System default organizational group"}
                      </TableCell>
                      <TableCell className="text-right py-4">
                        <div className="flex items-center justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            title="Edit Details"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            onClick={() => setDeleteId(item._id)}
                            title="Archive Category"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        <CardFooter className="border-t py-4 bg-muted/5 flex justify-center">
          {!loading && categories.length > 0 && (
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={handlePageChange} 
            />
          )}
        </CardFooter>
      </Card>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Archive Category Node"
        description="Are you sure you want to archive this category? This operation will affect the organizational structure of products mapped to this node."
        confirmText="Confirm Archive"
        variant="destructive"
        loading={isDeleting}
      />
    </div>
  );
};

export default Category;