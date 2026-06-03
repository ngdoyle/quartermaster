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
  const [subcategory, setSubcategory] = useState<string>("");
  const [hasBallistics, setHasBallistics] = useState<string>("");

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
                  <SelectItem value="ammunition">Ammunition</SelectItem>
                  <SelectItem value="uniforms">Uniforms</SelectItem>
                  <SelectItem value="duty_gear">Duty Gear</SelectItem>
                  <SelectItem value="less_lethal">Less-Lethal</SelectItem>
                  <SelectItem value="ballistic_vests">Ballistic Vests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subcategory">Subcategory <span className="text-destructive">*</span></Label>
              <Select onValueChange={setSubcategory}>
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
                  ) : category === "ammunition" ? (
                    <>
                      <SelectItem value="handgun_ammo">Handgun</SelectItem>
                      <SelectItem value="rifle_ammo">Rifle</SelectItem>
                      <SelectItem value="shotgun_ammo">Shotgun</SelectItem>
                      <SelectItem value="40mm_ammo">40mm Grenade Launcher (Less Lethal)</SelectItem>
                      <SelectItem value="simunitions_ammo">Simunitions</SelectItem>
                      <SelectItem value="sniper_rifle_ammo">Sniper Rifle</SelectItem>
                    </>
                  ) : category === "less_lethal" ? (
                    <>
                      <SelectItem value="oc_spray">OC Spray</SelectItem>
                      <SelectItem value="baton">Baton</SelectItem>
                      <SelectItem value="taser">TASER</SelectItem>
                      <SelectItem value="taser_cartridge">TASER Cartridges</SelectItem>
                    </>
                  ) : category === "ballistic_vests" ? (
                    <>
                      <SelectItem value="inner_carrier">Inner Carrier</SelectItem>
                      <SelectItem value="outer_carrier">Outer Carrier</SelectItem>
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

          {category === "firearms" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="make">Make <span className="text-destructive">*</span></Label>
                  <Input id="make" placeholder="e.g. Glock" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Model <span className="text-destructive">*</span></Label>
                  <Input id="model" placeholder="e.g. 17 Gen 5" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="caliber">Caliber <span className="text-destructive">*</span></Label>
                  <Input id="caliber" placeholder="e.g. 9mm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serial">Serial Number <span className="text-destructive">*</span></Label>
                  <Input id="serial" placeholder="Enter exact serial" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="last_inspection">Last Inspection Date <span className="text-destructive">*</span></Label>
                <Input id="last_inspection" type="date" />
              </div>
            </div>
          )}

          {category === "uniforms" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="brand" placeholder="e.g. 5.11, Blauer" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">Color <span className="text-destructive">*</span></Label>
                  <Input id="color" placeholder="e.g. Navy, Black" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="size">Size <span className="text-destructive">*</span></Label>
                  <Input id="size" placeholder="e.g. L, 34R" />
                </div>
                <div className="space-y-2">
                  {subcategory === "accessories" ? (
                    <>
                      <Label htmlFor="clothing_type">Accessory Type <span className="text-destructive">*</span></Label>
                      <Select>
                        <SelectTrigger id="clothing_type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="badge_chest">Badge Chest</SelectItem>
                          <SelectItem value="badge_wallet">Badge Wallet</SelectItem>
                          <SelectItem value="badge_velcro">Badge Velcro</SelectItem>
                          <SelectItem value="ball_cap">UFPD Ball Cap</SelectItem>
                          <SelectItem value="winter_cap">Winter Cap</SelectItem>
                          <SelectItem value="necktie">Necktie</SelectItem>
                          <SelectItem value="collar_brass">Collar Brass</SelectItem>
                          <SelectItem value="name_plate_metal">Name Plate Metal</SelectItem>
                          <SelectItem value="name_plate_velcro">Name Plate Velcro</SelectItem>
                        </SelectContent>
                      </Select>
                    </>
                  ) : (
                    <>
                      <Label htmlFor="clothing_type">Clothing Type <span className="text-destructive">*</span></Label>
                      <Select>
                        <SelectTrigger id="clothing_type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sweater">Job Sweater/Jacket</SelectItem>
                          <SelectItem value="raincoat">Raincoat</SelectItem>
                          {subcategory === "sworn" && (
                            <>
                              <SelectItem value="class_a_ls">Class A Shirt LS</SelectItem>
                              <SelectItem value="class_a_pants">Class A Pants</SelectItem>
                            </>
                          )}
                          <SelectItem value="duty_ss">Duty Shirt SS</SelectItem>
                          <SelectItem value="duty_ls">Duty Shirt LS</SelectItem>
                          <SelectItem value="duty_pants">Duty Pants</SelectItem>
                          {subcategory === "sworn" && (
                            <>
                              <SelectItem value="duty_shorts">Duty Shorts</SelectItem>
                              <SelectItem value="training_ss">Training Shirt SS</SelectItem>
                              <SelectItem value="training_ls">Training Shirt LS</SelectItem>
                              <SelectItem value="honor_guard_ls">Honor Guard Shirt LS</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {category === "duty_gear" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gear_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="gear_brand" placeholder="e.g. Bianchi, Safariland" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gear_color">Color <span className="text-destructive">*</span></Label>
                  <Input id="gear_color" placeholder="e.g. Black" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gear_style">Style <span className="text-destructive">*</span></Label>
                  <Input id="gear_style" placeholder="e.g. Basketweave, Nylon" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gear_size">Size <span className="text-destructive">*</span></Label>
                  <Input id="gear_size" placeholder="e.g. 34, L" />
                </div>
              </div>
            </div>
          )}

          {category === "less_lethal" && subcategory === "oc_spray" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ll_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="ll_brand" placeholder="e.g. Defense Technology" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ll_model">Model <span className="text-destructive">*</span></Label>
                  <Input id="ll_model" placeholder="e.g. MK-4" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ll_type">Type <span className="text-destructive">*</span></Label>
                  <Select>
                    <SelectTrigger id="ll_type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stream">Stream</SelectItem>
                      <SelectItem value="foam">Foam</SelectItem>
                      <SelectItem value="gel">Gel</SelectItem>
                      <SelectItem value="gas">Gas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ll_expiration">Expiration Date <span className="text-destructive">*</span></Label>
                  <Input id="ll_expiration" type="date" />
                </div>
              </div>
            </div>
          )}

          {category === "less_lethal" && subcategory === "baton" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ll_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="ll_brand" placeholder="e.g. ASP" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ll_model">Model <span className="text-destructive">*</span></Label>
                  <Input id="ll_model" placeholder="e.g. Friction Loc" />
                </div>
              </div>
            </div>
          )}

          {category === "less_lethal" && subcategory === "taser" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ll_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="ll_brand" placeholder="e.g. Axon" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ll_model">Model <span className="text-destructive">*</span></Label>
                  <Input id="ll_model" placeholder="e.g. TASER 7" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ll_serial">Serial Number <span className="text-destructive">*</span></Label>
                <Input id="ll_serial" placeholder="Enter exact serial" />
              </div>
            </div>
          )}

          {category === "less_lethal" && subcategory === "taser_cartridge" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ll_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="ll_brand" placeholder="e.g. Axon" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ll_type">Type <span className="text-destructive">*</span></Label>
                  <Select>
                    <SelectTrigger id="ll_type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3_degree">3 degree</SelectItem>
                      <SelectItem value="12_degree">12 degree</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ll_distance">Distance <span className="text-destructive">*</span></Label>
                  <Select>
                    <SelectTrigger id="ll_distance">
                      <SelectValue placeholder="Select distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="25_feet">25 feet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ll_serial">Serial Number <span className="text-destructive">*</span></Label>
                  <Input id="ll_serial" placeholder="Enter exact serial" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ll_expiration">Expiration Date <span className="text-destructive">*</span></Label>
                <Input id="ll_expiration" type="date" />
              </div>
            </div>
          )}

          {category === "ballistic_vests" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vest_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="vest_brand" placeholder="e.g. Point Blank" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vest_ballistics">Ballistics <span className="text-destructive">*</span></Label>
                  <Select onValueChange={setHasBallistics}>
                    <SelectTrigger id="vest_ballistics">
                      <SelectValue placeholder="Select Yes/No" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {hasBallistics === "yes" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="front_panel_serial">Front Panel Serial Number <span className="text-destructive">*</span></Label>
                    <Input id="front_panel_serial" placeholder="Enter front serial" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="back_panel_serial">Back Panel Serial Number <span className="text-destructive">*</span></Label>
                    <Input id="back_panel_serial" placeholder="Enter back serial" />
                  </div>
                </div>
              )}
            </div>
          )}

          {category === "ammunition" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ammo_brand">Brand <span className="text-destructive">*</span></Label>
                  <Input id="ammo_brand" placeholder="e.g. Federal, Winchester" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ammo_model">Model <span className="text-destructive">*</span></Label>
                  <Input id="ammo_model" placeholder="e.g. HST, Ranger" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ammo_caliber">Caliber <span className="text-destructive">*</span></Label>
                  <Select>
                    <SelectTrigger id="ammo_caliber">
                      <SelectValue placeholder="Select caliber" />
                    </SelectTrigger>
                    <SelectContent>
                      {subcategory === "handgun_ammo" && (
                        <SelectItem value="9mm">9mm</SelectItem>
                      )}
                      {(subcategory === "rifle_ammo" || subcategory === "simunitions_ammo" || subcategory === "sniper_rifle_ammo") && (
                        <>
                          <SelectItem value=".223">.223</SelectItem>
                          {subcategory === "rifle_ammo" && <SelectItem value="5.56">5.56</SelectItem>}
                        </>
                      )}
                      {subcategory === "simunitions_ammo" && (
                        <>
                          <SelectItem value="9mm">9mm</SelectItem>
                          <SelectItem value=".38">.38</SelectItem>
                        </>
                      )}
                      {subcategory === "shotgun_ammo" && (
                        <SelectItem value="12ga">12ga</SelectItem>
                      )}
                      {subcategory === "40mm_ammo" && (
                        <SelectItem value="40mm">40mm</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ammo_type">Type <span className="text-destructive">*</span></Label>
                  <Select>
                    <SelectTrigger id="ammo_type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {(subcategory === "handgun_ammo" || subcategory === "rifle_ammo" || subcategory === "sniper_rifle_ammo") && (
                        <>
                          <SelectItem value="practice">Practice</SelectItem>
                          <SelectItem value="frangible">Frangible</SelectItem>
                          <SelectItem value="duty">Duty</SelectItem>
                        </>
                      )}
                      {subcategory === "shotgun_ammo" && (
                        <>
                          <SelectItem value="drag_stabilized">Drag Stabilized Bean Bag (Less Lethal)</SelectItem>
                          <SelectItem value="breaching">Breaching (Lethal)</SelectItem>
                        </>
                      )}
                      {subcategory === "40mm_ammo" && (
                        <>
                          <SelectItem value="direct_impact">Direct Impact Marking (Less Lethal)</SelectItem>
                          <SelectItem value="exact_impact">Exact Impact Marking (Less Lethal)</SelectItem>
                          <SelectItem value="oc_direct">OC Direct Impact Marking (Less Lethal)</SelectItem>
                        </>
                      )}
                      {subcategory === "simunitions_ammo" && (
                        <>
                          <SelectItem value="marking">Marking</SelectItem>
                          <SelectItem value="non_marking">Non-Marking</SelectItem>
                          <SelectItem value="loud_blank">Loud Blank</SelectItem>
                          <SelectItem value="quiet_blank">Quiet Blank</SelectItem>
                          <SelectItem value="primer">Primer</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {(subcategory === "handgun_ammo" || subcategory === "rifle_ammo" || subcategory === "sniper_rifle_ammo") && (
                  <div className="space-y-2">
                    <Label htmlFor="ammo_grain">Grain Weight <span className="text-destructive">*</span></Label>
                    <Input id="ammo_grain" type="number" placeholder="e.g. 115" />
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="ammo_quantity">Quantity <span className="text-destructive">*</span></Label>
                  <Input id="ammo_quantity" type="number" placeholder="Enter amount" />
                </div>
              </div>
            </div>
          )}

          {category !== "firearms" && category !== "uniforms" && category !== "duty_gear" && category !== "less_lethal" && category !== "ballistic_vests" && category !== "ammunition" && (
             <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="serial">Serial Number (if applicable) <span className="text-destructive">*</span></Label>
                <Input id="serial" placeholder="Leave blank if none" />
              </div>
             </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} data-testid="button-save-item">Save Item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}