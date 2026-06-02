import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export function AddUserModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    toast.success("System user added successfully", {
      description: "The user can now log into the system."
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add System User</DialogTitle>
          <DialogDescription>
            Create an account with access to the Quartermaster Command dashboard.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
            <Input id="name" placeholder="e.g. Admin User" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="username">Username <span className="text-destructive">*</span></Label>
            <Input id="username" placeholder="e.g. jdoe_qm" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Temporary Password <span className="text-destructive">*</span></Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Access Role <span className="text-destructive">*</span></Label>
            <Select defaultValue="quartermaster">
              <SelectTrigger id="role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="quartermaster">Quartermaster</SelectItem>
                <SelectItem value="readonly">Read-only/Command</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} data-testid="button-save-user">Create User</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}