/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Mail, Phone, Trash2, CheckCircle2, UserLock, UserPlus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import AddUser from "./components/AddUser";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Pagination from "@/components/common/Pagination";
import { UserStats } from "./components/UserStats";
import { RoleAssignmentDialog } from "./components/RoleAssignmentDialog";
import RefreshBtn from "@/components/common/RefreshBtn";

const Users = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [roles, setRoles] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<string>("");
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);

  const fetchUsers = async (page = currentPage) => {
    setLoading(true);
    try {
      const res = await api.get(`/auth/all?page=${page}&limit=5`);
      setData(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const res = await api.get("/roles");
      setRoles(res.data.data || []);
    } catch {
      toast.error("Failed to load roles");
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
    fetchRoles();
  }, []);

  const handleAction = async (promise: Promise<any>, successMsg: string) => {
    try {
      await promise;
      toast.success(successMsg);
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  const handleRoleUpdate = async () => {
    if (!selectedUser || !selectedRoleId) return;
    setLoading(true);
    await handleAction(api.patch(`/auth/assign/${selectedUser._id}`, { role: selectedRoleId }), "Role assigned successfully");
    setIsRoleDialogOpen(false);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">Manage staff accounts and permissions.</p>
        </div>
        <div className="flex items-center gap-2">
  <RefreshBtn 
    onRefresh={() => fetchUsers()} 
    isLoading={loading} 
  />
  <AddUser onRefresh={fetchUsers} />
</div>
      </div>

      <UserStats 
        loading={loading} 
        totalCount={data.length} 
        pendingCount={data.filter(u => !u.isApproved).length} 
      />

      <Card>
        <CardHeader>
          <CardTitle>Staff Directory</CardTitle>
          <CardDescription>Manage roles and system access.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>User</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading && data.length === 0 ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}><TableCell colSpan={5}><Skeleton className="h-12 w-full" /></TableCell></TableRow>
                  ))
                ) : data.map((u) => (
                  <TableRow key={u._id} className="group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">{u.name.charAt(0)}</div>
                        <div>
                          <p className="text-sm font-semibold">{u.name}</p>
                          <p className="text-[10px] text-muted-foreground uppercase">ID: {u._id.slice(-6)}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs text-muted-foreground">
                        <div className="flex items-center gap-1"><Mail size={12} /> {u.email}</div>
                        <div className="flex items-center gap-1"><Phone size={12} /> {u.phone || "---"}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {u.roleId ? <Badge variant="secondary">{u.roleId.name}</Badge> : <span className="text-xs italic text-destructive">No Role</span>}
                    </TableCell>
                    <TableCell>
                      {u.isApproved ? (
                        <div className="flex items-center gap-2 text-emerald-600 w-fit px-2.5 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[10px] font-black uppercase tracking-wider">Approved</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-amber-600 w-fit px-2.5 py-1 rounded-full border border-amber-500/20 bg-amber-500/5">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          <span className="text-[10px] font-black uppercase tracking-wider">Pending Review</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {!u.isApproved ? (
                            <DropdownMenuItem onClick={() => handleAction(api.patch(`/auth/approve/${u._id}`), "User approved")}>
                              <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-500" /> Approve
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => setRevokeId(u._id)}>
                              <UserLock className="mr-2 h-4 w-4 text-amber-500" /> Revoke
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => { setSelectedUser(u); setSelectedRoleId(u.roleId?._id || ""); setIsRoleDialogOpen(true); }} className="cursor-pointer">
                            <UserPlus className="mr-2 h-4 w-4" /> Change Role
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={() => setDeleteId(u._id)}><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {!loading && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(p) => { setCurrentPage(p); fetchUsers(p); }} />}
        </CardContent>
      </Card>

      <RoleAssignmentDialog 
        isOpen={isRoleDialogOpen} 
        onOpenChange={setIsRoleDialogOpen} 
        selectedUser={selectedUser} 
        roles={roles} 
        selectedRoleId={selectedRoleId} 
        onRoleChange={setSelectedRoleId} 
        onConfirm={handleRoleUpdate} 
        loading={loading} 
      />

      <ConfirmDialog isOpen={!!revokeId} onClose={() => setRevokeId(null)} onConfirm={() => { handleAction(api.patch(`/auth/revoke/${revokeId}`), "Authority revoked"); setRevokeId(null); }} title="Revoke Authority" description="This will log the user out." confirmText="Revoke Now" variant="destructive" />
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { handleAction(api.delete(`/auth/delete/${deleteId}`), "Account deleted"); setDeleteId(null); }} title="Delete Account" description="This action is irreversible." confirmText="Delete" variant="destructive" />
    </div>
  );
};

export default Users;