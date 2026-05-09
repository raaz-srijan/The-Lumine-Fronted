/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState, useMemo } from "react";
import api from "../../lib/axios";
import { toast } from "sonner";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { 
  Key, 
  Search,
  Filter,
  ShieldCheck
} from "lucide-react";
import Pagination from "@/components/common/Pagination";
import AddPermissions from "./components/AddPermissions";
import DeletePermission from "./components/DeletePermission";
import RefreshBtn from "@/components/common/RefreshBtn";

interface IPermission {
  _id: string;
  name: string;
  group: string;
  description?: string;
}

const Permissions = () => {
  const [permissions, setPermissions] = useState<IPermission[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchPermissions = async (page = currentPage) => {
    try {
      setLoading(true);
      const res = await api.get(`/permissions?page=${page}&limit=5`);
      setPermissions(res.data.data || res.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch permissions registry.");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchPermissions(page);
  };

  useEffect(() => {
    const loadPermissions = async () => {
      await fetchPermissions();
    };

    void loadPermissions();
  }, []);

  // Performance: Only filter when search term or data actually changes
  const filteredPermissions = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return permissions.filter(perm => 
      perm.name.toLowerCase().includes(term) ||
      perm.group?.toLowerCase().includes(term)
    );
  }, [searchTerm, permissions]);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Permissions</h1>
          <p className="text-muted-foreground">Define and map fine-grained access nodes for system roles.</p>
        </div>
        <div className="flex gap-2">
          <RefreshBtn onRefresh={() => fetchPermissions()} isLoading={loading} />
          <AddPermissions onRefresh={() => fetchPermissions()} />
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <CardTitle>Permission Registry</CardTitle>
              <CardDescription>A complete list of permission keys used for authorization logic.</CardDescription>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Filter by name or group..."
                  className="pl-9 h-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border bg-card">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[300px] pl-6 font-semibold py-4">Permission Identity</TableHead>
                  <TableHead className="font-semibold py-4">Context Group</TableHead>
                  <TableHead className="hidden lg:table-cell font-semibold py-4">Functional Scope</TableHead>
                  <TableHead className="font-semibold py-4">Integrity</TableHead>
                  <TableHead className="text-right pr-6 font-semibold py-4">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell className="pl-6"><Skeleton className="h-5 w-48" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell className="hidden lg:table-cell"><Skeleton className="h-5 w-full" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell className="text-right pr-6"><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredPermissions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-48 text-center">
                      <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                        <ShieldCheck className="w-8 h-8 opacity-20" />
                        <p className="italic text-sm">No permission nodes match your criteria.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPermissions.map((perm) => (
                    <TableRow key={perm._id} className="group hover:bg-primary/[0.02] transition-colors border-l-4 border-l-transparent hover:border-l-primary">
                      <TableCell className="pl-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-inner">
                            <Key className="w-4 h-4" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-black text-foreground text-[11px] uppercase tracking-wider group-hover:text-primary transition-colors">
                                {perm.name}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">System Reference Key</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-5">
                        <Badge variant="secondary" className="bg-muted/50 text-muted-foreground border-none text-[9px] font-black uppercase tracking-tighter px-2.5 py-0.5">
                          {perm.group || "Global"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground hidden lg:table-cell max-w-md italic py-5">
                        {perm.description || "No behavioral scope defined for this node."}
                      </TableCell>
                      <TableCell className="py-5">
                        <div className="flex items-center gap-2 text-emerald-600 bg-emerald-500/5 px-2.5 py-1 rounded-full border border-emerald-500/10 w-fit">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[10px] font-black uppercase tracking-wider">Operational</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right pr-6 py-5">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <DeletePermission 
                            permissionId={perm._id} 
                            permissionName={perm.name} 
                            onRefresh={() => fetchPermissions()} 
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          {!loading && filteredPermissions.length > 0 && (
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={handlePageChange} 
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Permissions;