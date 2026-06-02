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

          <div className="space-y-2">
            <Label htmlFor="rank">Rank <span className="text-destructive">*</span></Label>
            <Select>
              <SelectTrigger id="rank">
                <SelectValue placeholder="Select rank" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="le_trainee">LE Trainee</SelectItem>
                <SelectItem value="officer">Officer</SelectItem>
                <SelectItem value="detective">Detective</SelectItem>
                <SelectItem value="sergeant">Sergeant</SelectItem>
                <SelectItem value="lieutenant">Lieutenant</SelectItem>
                <SelectItem value="captain">Captain</SelectItem>
                <SelectItem value="major">Major</SelectItem>
                <SelectItem value="deputy_chief">Deputy Chief</SelectItem>
                <SelectItem value="chief">Chief</SelectItem>
                <SelectItem value="pco_i">PCO I</SelectItem>
                <SelectItem value="pco_ii">PCO II</SelectItem>
                <SelectItem value="pco_iii">PCO III</SelectItem>
                <SelectItem value="ntbs">NTBS</SelectItem>
                <SelectItem value="pst">PST</SelectItem>
                <SelectItem value="senior_pst">Senior PST</SelectItem>
                <SelectItem value="fst">FST</SelectItem>
                <SelectItem value="victim_advocate">Victim Advocate</SelectItem>
                <SelectItem value="pe_tech">P&E Technician</SelectItem>
                <SelectItem value="clinician_i">Clinician I</SelectItem>
                <SelectItem value="clinician_ii">Clinician II</SelectItem>
                <SelectItem value="assistant_director">Assistant Director</SelectItem>
                <SelectItem value="associate_director">Associate Director</SelectItem>
                <SelectItem value="director">Director</SelectItem>
                <SelectItem value="non_sworn">Non-Sworn Support Staff</SelectItem>
              </SelectContent>
            </Select>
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

          <div className="grid grid-cols-2 gap-4">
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
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} data-testid="button-save-person">Save Personnel</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}