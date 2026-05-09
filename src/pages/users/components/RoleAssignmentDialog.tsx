/* eslint-disable @typescript-eslint/no-explicit-any */

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface RoleAssignmentDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedUser: any;
  roles: any[];
  selectedRoleId: string;
  onRoleChange: (id: string) => void;
  onConfirm: () => void;
  loading: boolean;
}

export const RoleAssignmentDialog = ({
  isOpen,
  onOpenChange,
  selectedUser,
  roles,
  selectedRoleId,
  onRoleChange,
  onConfirm,
  loading,
}: RoleAssignmentDialogProps) => (
  <Dialog open={isOpen} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Assign Role</DialogTitle>
        <DialogDescription>
          Select a system role for <strong>{selectedUser?.name}</strong>. This will also auto-approve the user.
        </DialogDescription>
      </DialogHeader>
      <div className="py-4">
        <Select value={selectedRoleId} onValueChange={onRoleChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            {roles.map((role) => (
              <SelectItem key={role._id} value={role._id}>{role.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
        <Button onClick={onConfirm} disabled={loading || !selectedRoleId}>Save Changes</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);