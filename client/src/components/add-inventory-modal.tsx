import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export function AddInventoryModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<string>("");

  const handleSave = () => {
    toast.success("Inventory item added successfully", {
      description: "The item has been added to storage."
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Inventory Item</DialogTitle>
          <DialogDescription>
            Enter the details of the new equipment or gear to add it to the system.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category <span className="text-destructive">*</span></Label>
              <Select onValueChange={setCategory}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="firearms">Firearms</SelectItem>
                  <SelectItem value="uniforms">Uniforms</SelectItem>
                  <SelectItem value="duty_gear">Duty Gear</SelectItem>
                  <SelectItem value="less_lethal">Less-Lethal</SelectItem>
                  <SelectItem value="oc_spray">OC Spray</SelectItem>
                  <SelectItem value="ballistic_vests">Ballistic Vests</SelectItem>
                  <SelectItem value="specialty">Specialty Unit Gear</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subcategory">Subcategory <span className="text-destructive">*</span></Label>
              <Select>
                <SelectTrigger id="subcategory" disabled={!category}>
                  <SelectValue placeholder="Select subcategory" />
                </SelectTrigger>
                <SelectContent>
                  {category === "uniforms" ? (
                    <>
                      <SelectItem value="sworn">Sworn Duty Uniforms</SelectItem>
                      <SelectItem value="non_sworn">Non-Sworn Duty Uniforms</SelectItem>
                      <SelectItem value="accessories">Uniform Accessories</SelectItem>
                    </>
                  ) : category === "duty_gear" ? (
                    <>
                      <SelectItem value="sworn_gear">Sworn Duty Gear</SelectItem>
                      <SelectItem value="non_sworn_gear">Non-Sworn Duty Gear</SelectItem>
                    </>
                  ) : category === "firearms" ? (
                    <>
                      <SelectItem value="handgun">Handgun</SelectItem>
                      <SelectItem value="rifle">Rifle</SelectItem>
                      <SelectItem value="shotgun_ll">Shotgun (Less Lethal)</SelectItem>
                      <SelectItem value="40mm_ll">40mm Grenade Launcher (Less Lethal)</SelectItem>
                      <SelectItem value="simunitions">Simunitions</SelectItem>
                      <SelectItem value="sniper_rifle">Sniper Rifle</SelectItem>
                    </>
                  ) : (
                    <SelectItem value="general">General / Default</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Item Name / Description <span className="text-destructive">*</span></Label>
            <Input id="name" placeholder="e.g. Glock 17 Gen 5, Safariland Level IIIA, Class A Shirt" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Storage Location <span className="text-destructive">*</span></Label>
              <Select defaultValue="storage_a">
                <SelectTrigger id="location">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="storage_a">Storage A</SelectItem>
                  <SelectItem value="storage_b">Storage B</SelectItem>
                  <SelectItem value="storage_c">Storage C (Armory)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="condition">Condition <span className="text-destructive">*</span></Label>
              <Select defaultValue="new">
                <SelectTrigger id="condition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="serial">Serial Number</Label>
              <Input id="serial" placeholder="Leave blank if none" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Input id="size" placeholder="e.g. L, XL, 34, 10.5" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mfg_date">Manufacture Date</Label>
              <Input id="mfg_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="exp_date">Expiration Date</Label>
              <Input id="exp_date" type="date" />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} data-testid="button-save-item">Save Item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}