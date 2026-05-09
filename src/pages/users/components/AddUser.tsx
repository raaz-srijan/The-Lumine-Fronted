/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";
import { 
  UserPlus, 
  Loader2, 
  Mail, 
  User, 
  Phone, 
  Lock, 
  Shield 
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

const AddUser = ({ onRefresh }: { onRefresh: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [roles, setRoles] = useState<{ _id: string; name: string }[]>([]);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    roleId: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const fetchRoles = async () => {
        try {
          const res = await api.get("/roles");
          setRoles(res.data.data || []);
        } catch {
          console.error("Failed to fetch roles");
        }
      };
      fetchRoles();
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, roleId: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", formData);
      toast.success("Staff member created successfully!");
      setIsOpen(false);
      onRefresh();
      setFormData({
        name: "", 
        email: "", 
        phone: "", 
        password: "", 
        roleId: "" 
      });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <UserPlus size={16} /> Add Staff
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <UserPlus className="w-6 h-6 text-primary" />
            Register New Staff
          </DialogTitle>
          <DialogDescription>
            Create a new account for a staff member. They will need to verify their email before logging in.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-3.5 h-3.5" />
                Full Name
              </Label>
              <Input 
                id="name"
                name="name" 
                required 
                placeholder="John Doe" 
                onChange={handleChange} 
                value={formData.name} 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  Email Address
                </Label>
                <Input 
                  id="email"
                  type="email"
                  name="email" 
                  required 
                  placeholder="john@example.com" 
                  onChange={handleChange} 
                  value={formData.email} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" />
                  Phone Number
                </Label>
                <Input 
                  id="phone"
                  name="phone" 
                  placeholder="+1 234 567 890" 
                  onChange={handleChange} 
                  value={formData.phone} 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="roleId" className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" />
                System Role
              </Label>
              <Select 
                value={formData.roleId} 
                onValueChange={handleSelectChange}
                required
              >
                <SelectTrigger id="roleId">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role._id} value={role._id}>
                      {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5" />
                Initial Password
              </Label>
              <Input 
                id="password"
                type="password"
                name="password" 
                required 
                placeholder="Min. 6 characters" 
                onChange={handleChange} 
                value={formData.password} 
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 border-t pt-6 mt-6">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddUser;
