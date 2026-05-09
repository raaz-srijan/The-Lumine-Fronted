/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import api from "../../lib/axios";
import { toast } from "sonner";
import Pagination from "@/components/common/Pagination";
import RefreshBtn from "@/components/common/RefreshBtn";

import { RoleCard } from "./components/RoleCard";
import { RoleSkeleton } from "./components/RoleSkeleton";
import { EmptyRoles } from "./components/EmptyRoles";
import AddRole from "./components/AddRole";

interface IRole {
  _id: string;
  name: string;
  permissions: { _id: string; name: string }[] | string[];
  description?: string;
}

const Roles = () => {
  const [roles, setRoles] = useState<IRole[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchRoles = useCallback(async (page: number) => {
    setLoading(true);
    try {
      const res = await api.get(`/roles?page=${page}&limit=6`);
      setRoles(res.data.data || res.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch roles registry.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRoles(currentPage);
  }, [currentPage, fetchRoles]);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Access Control</h1>
          <p className="text-muted-foreground">Manage user roles and system permissions.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <RefreshBtn onRefresh={() => { setLoading(true); fetchRoles(currentPage); }} isLoading={loading} />
          <AddRole onRefresh={() => fetchRoles(currentPage)} />
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <RoleSkeleton key={i} />)
        ) : roles.length > 0 ? (
          roles.map((role) => <RoleCard key={role._id} role={role} />)
        ) : (
          <EmptyRoles />
        )}
      </main>

      {/* Pagination Footer */}
      {!loading && roles.length > 0 && (
        <footer className="mt-8 pt-6 border-t">
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={setCurrentPage} 
          />
        </footer>
      )}
    </div>
  );
};

export default Roles;