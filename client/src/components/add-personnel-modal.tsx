import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, X } from "lucide-react";

const SPECIALTY_UNITS = [
  "Patrol/Operations", "Training Division", "Training Instructor", "CSD", "CID", 
  "Special Operations", "BSD", "Communications", "Admin", "K9", "Rifle Team", 
  "Bicycle Team", "Traffic Team", "Drone Team", "Honor Guard", "Field Training Officer", 
  "Co-Responder Team"
];

export function AddPersonnelModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [selectedUnits, setSelectedUnits] = useState<string[]>([]);

  const handleSave = () => {
    toast.success("Personnel added successfully", {
      description: "The new personnel record has been created."
    });
    setOpen(false);
    setSelectedUnits([]); // Reset on save
  };

  const toggleUnit = (unit: string) => {
    setSelectedUnits(prev => 
      prev.includes(unit) ? prev.filter(u => u !== unit) : [...prev, unit]
    );
  };

  const removeUnit = (unit: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedUnits(prev => prev.filter(u => u !== unit));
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

          <div className="space-y-3">
            <Label>Specialty Unit / Assignment</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex min-h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background cursor-pointer">
                  <div className="flex flex-wrap gap-1">
                    {selectedUnits.length === 0 && <span className="text-muted-foreground">Select units...</span>}
                    {selectedUnits.map(unit => (
                      <Badge key={unit} variant="secondary" className="mr-1 mb-1">
                        {unit}
                        <X 
                          className="w-3 h-3 ml-1 cursor-pointer hover:text-destructive" 
                          onClick={(e) => removeUnit(unit, e)}
                        />
                      </Badge>
                    ))}
                  </div>
                  <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[450px] max-h-[300px] overflow-y-auto">
                {SPECIALTY_UNITS.map(unit => (
                  <DropdownMenuCheckboxItem 
                    key={unit} 
                    checked={selectedUnits.includes(unit)}
                    onCheckedChange={() => toggleUnit(unit)}
                    onSelect={(e) => e.preventDefault()}
                  >
                    {unit}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="space-y-2 pt-2">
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