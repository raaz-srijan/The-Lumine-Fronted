/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import api from "@/lib/axios";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Shield, 
  ChevronLeft, 
  Save, 
  CheckCircle2, 
  Key,
  ShieldCheck,
  Search,
  CheckSquare,
  Square
} from "lucide-react";

interface IPermission {
  _id: string;
  name: string;
  group: string;
}

const EditRole = () => {
  const { id } = useParams();
  
  const [allPermissions, setAllPermissions] = useState<IPermission[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [roleName, setRoleName] = useState("");
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [roleRes, permRes] = await Promise.all([
          api.get(`/roles/${id}`),
          api.get("/permissions?limit=200") // Increased limit to ensure full list
        ]);
        
        const roleData = roleRes.data.data;
        if (!roleData) throw new Error("Role data not found");

        setRoleName(roleData.name);
        
        const permIds = roleData.permissions.map((p: any) => 
          typeof p === 'object' ? p._id : p
        );
        setSelectedPermissions(permIds);
        setAllPermissions(permRes.data.data || []);
      } catch (err: any) {
        toast.error(err.response?.data?.message || err.message || "Failed to load role details");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const togglePermission = (permId: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permId) 
        ? prev.filter(id => id !== permId) 
        : [...prev, permId]
    );
  };

  // Helper to select/deselect whole groups
  const toggleGroup = (groupPermissions: IPermission[], isSelected: boolean) => {
    const groupIds = groupPermissions.map(p => p._id);
    if (isSelected) {
      setSelectedPermissions(prev => prev.filter(id => !groupIds.includes(id)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...groupIds])]);
    }
  };

  const handleSave = async () => {
    if (!roleName.trim()) {
      toast.error("Role name is required");
      return;
    }

    try {
      setSaving(true);
      await api.patch(`/roles/${id}`, {
        name: roleName,
        permissions: selectedPermissions
      });
      toast.success("Updated Successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update role");
    } finally {
      setSaving(false);
    }
  };

  // Memoized grouped permissions for performance
  const groupedPermissions = useMemo(() => {
    return allPermissions.reduce((acc, perm) => {
      const group = perm.group || "General";
      if (!acc[group]) acc[group] = [];
      acc[group].push(perm);
      return acc;
    }, {} as Record<string, IPermission[]>);
  }, [allPermissions]);

  const filteredGroups = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return Object.keys(groupedPermissions).filter(group => 
      group.toLowerCase().includes(term) ||
      groupedPermissions[group].some(p => p.name.toLowerCase().includes(term))
    );
  }, [groupedPermissions, searchTerm]);

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto p-8">
        <Skeleton className="h-8 w-32" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-[400px] lg:col-span-1" />
          <Skeleton className="h-[600px] lg:col-span-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" asChild className="hover:bg-transparent p-0">
          <Link to="/roles" className="flex items-center text-muted-foreground hover:text-primary">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Roles Registry
          </Link>
        </Button>
        <Badge variant="outline" className="font-mono text-[10px]">UUID: {id}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: Role Configuration */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-primary/10 shadow-xl shadow-primary/5">
            <CardHeader className="bg-primary/[0.03] border-b">
              <div className="p-3 bg-primary/10 rounded-xl w-fit mb-3">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Role Settings</CardTitle>
              <CardDescription>Update name and core status.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="roleName" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Display Name</Label>
                <Input 
                  id="roleName" 
                  value={roleName} 
                  onChange={(e) => setRoleName(e.target.value)}
                  className="font-bold text-lg h-11"
                />
              </div>
              
              <div className="p-4 bg-muted/40 rounded-xl border border-dashed space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                  <Shield className="h-3 w-3" /> Integrity Summary
                </h4>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground font-medium">Mapped Nodes</span>
                  <span className="font-bold">{selectedPermissions.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground font-medium">Availability</span>
                  <Badge className="bg-emerald-500/10 text-emerald-600 border-none h-5 px-2">Ready</Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3 pt-2">
              <Button 
                className="w-full h-11 transition-all active:scale-95" 
                onClick={handleSave} 
                disabled={saving}
              >
                {saving ? "Processing..." : <><Save className="mr-2 h-4 w-4" /> Commit Changes</>}
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* RIGHT: Permissions Matrix */}
        <div className="lg:col-span-2">
          <Card className="border-muted-foreground/10 shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/20 border-b">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Key className="h-5 w-5 text-amber-500" />
                    Permission Matrix
                  </CardTitle>
                  <CardDescription>Toggle authority nodes for this specific role.</CardDescription>
                </div>
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Filter nodes..." 
                    className="pl-10 h-10 bg-background"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {filteredGroups.map(group => {
                  const groupPermissions = groupedPermissions[group];
                  const allInGroupSelected = groupPermissions.every(p => selectedPermissions.includes(p._id));
                  
                  return (
                    <div key={group} className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="uppercase text-[10px] tracking-widest font-black px-2 py-0.5">
                          {group}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-7 text-[10px] uppercase font-bold text-muted-foreground hover:text-primary"
                          onClick={() => toggleGroup(groupPermissions, allInGroupSelected)}
                        >
                          {allInGroupSelected ? <><Square className="mr-1.5 h-3 w-3" /> Deselect All</> : <><CheckSquare className="mr-1.5 h-3 w-3" /> Select All</>}
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {groupPermissions
                          .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                          .map((perm) => {
                            const isSelected = selectedPermissions.includes(perm._id);
                            return (
                              <div 
                                key={perm._id}
                                onClick={() => togglePermission(perm._id)}
                                className={`
                                  flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer
                                  ${isSelected 
                                    ? 'bg-primary/[0.04] border-primary/30 ring-1 ring-primary/10' 
                                    : 'bg-background hover:bg-muted/50 border-border'}
                                `}
                              >
                                <div className={`
                                  w-5 h-5 rounded flex items-center justify-center border transition-all
                                  ${isSelected ? 'bg-primary border-primary text-white' : 'bg-muted border-input text-transparent'}
                                `}>
                                  <CheckCircle2 size={12} strokeWidth={3} />
                                </div>
                                <span className={`text-[11px] font-black uppercase tracking-tight ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>
                                  {perm.name.replace(/_/g, ' ')}
                                </span>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EditRole;