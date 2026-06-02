import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export function AddPersonnelModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    toast.success("Personnel added successfully", {
      description: "The new personnel record has been created."
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Personnel</DialogTitle>
          <DialogDescription>
            Create a new record for an officer or employee in the system.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name <span className="text-destructive">*</span></Label>
              <Input id="first_name" placeholder="e.g. John" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name <span className="text-destructive">*</span></Label>
              <Input id="last_name" placeholder="e.g. Doe" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="badge">Badge / ID Number <span className="text-destructive">*</span></Label>
              <Input id="badge" placeholder="e.g. 1042" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role Type <span className="text-destructive">*</span></Label>
              <Select defaultValue="sworn">
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sworn">Sworn</SelectItem>
                  <SelectItem value="non_sworn_support">Non-Sworn Support Staff</SelectItem>
                  <SelectItem value="pco">PCO</SelectItem>
                  <SelectItem value="fst">FST</SelectItem>
                  <SelectItem value="pst">PST</SelectItem>
                  <SelectItem value="ntbs">NTBS</SelectItem>
                  <SelectItem value="clinician">Co-Responder Clinician</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">Specialty Unit / Assignment</Label>
            <Input id="unit" placeholder="e.g. Patrol, K-9, Traffic" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status <span className="text-destructive">*</span></Label>
            <Select defaultValue="active">
              <SelectTrigger id="status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} data-testid="button-save-person">Save Personnel</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}