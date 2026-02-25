import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, Download, FileSpreadsheet, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ImportInventoryModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [file, setFile] = useState<File | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setTimeout(() => setStep(2), 600); // Simulate processing delay
    }
  };

  const handleReset = () => {
    setStep(1);
    setFile(null);
  };

  const onOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setTimeout(handleReset, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Import Inventory</DialogTitle>
          <DialogDescription>
            Bulk import equipment, uniforms, and gear from a CSV or Excel spreadsheet.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8 px-4 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-muted -z-10 px-8">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
              />
            </div>
            
            {[
              { num: 1, label: "Upload" },
              { num: 2, label: "Map Fields" },
              { num: 3, label: "Review" }
            ].map((s) => (
              <div key={s.num} className="flex flex-col items-center gap-2 bg-background px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors ${
                  step > s.num ? 'bg-primary border-primary text-primary-foreground' :
                  step === s.num ? 'border-primary text-primary' :
                  'border-muted text-muted-foreground'
                }`}>
                  {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                </div>
                <span className={`text-xs font-medium ${step >= s.num ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Step 1: Upload */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-muted/40 p-4 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="w-8 h-8 text-blue-500" />
                  <div>
                    <h4 className="text-sm font-medium">Need a template?</h4>
                    <p className="text-xs text-muted-foreground">Download our standard CSV template with example rows.</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" data-testid="button-download-inventory-template">
                  <Download className="w-4 h-4 mr-2" />
                  Template
                </Button>
              </div>

              <div className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-12 text-center hover:bg-muted/10 transition-colors">
                <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                  <Upload className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium mb-1">Upload Spreadsheet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop your .csv or .xlsx file here, or click to browse.
                </p>
                <div className="relative inline-block">
                  <Button data-testid="button-browse-inventory-file">Browse Files</Button>
                  <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".csv, .xlsx, .xls"
                    onChange={handleFileSelect}
                    data-testid="input-inventory-file-upload"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Map Fields */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="bg-blue-500/10 border border-blue-200/50 rounded-lg p-3 flex gap-3 text-sm text-blue-600 dark:text-blue-400">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>We found <strong>8 columns</strong> in "{file?.name || 'inventory.csv'}". Map them to the correct system fields below.</p>
              </div>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-4">
                <div className="grid grid-cols-2 gap-4 pb-2 border-b text-sm font-medium text-muted-foreground sticky top-0 bg-background z-10">
                  <div>Your File Column</div>
                  <div>System Field</div>
                </div>

                {[
                  { fileCol: "Category", required: true, defaultMap: "category", eg: "Firearms, Uniforms" },
                  { fileCol: "Description/Name", required: true, defaultMap: "name", eg: "Glock 17 Gen 5" },
                  { fileCol: "Storage Location", required: true, defaultMap: "location", eg: "Storage A" },
                  { fileCol: "Condition", required: true, defaultMap: "condition", eg: "New, Good" },
                  { fileCol: "Serial Number", required: false, defaultMap: "serial", eg: "GLK9921" },
                  { fileCol: "Subcategory", required: false, defaultMap: "subcategory", eg: "Handgun, Sworn Duty Uniform" },
                  { fileCol: "Make/Model", required: false, defaultMap: "make_model", eg: "Glock / 17" },
                  { fileCol: "Size", required: false, defaultMap: "size", eg: "L, 34" },
                  { fileCol: "Manufacture Date", required: false, defaultMap: "mfg_date", eg: "2023-01-15" },
                ].map((mapping, i) => (
                  <div key={i} className="grid grid-cols-2 gap-4 items-center">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{mapping.fileCol}</span>
                      <span className="text-xs text-muted-foreground">e.g., {mapping.eg}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
                      <Select defaultValue={mapping.defaultMap}>
                        <SelectTrigger className={`w-full ${mapping.required && mapping.defaultMap === 'ignore' ? 'border-destructive' : ''}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ignore">-- Skip this column --</SelectItem>
                          <SelectItem value="category">Category {mapping.required && '*'}</SelectItem>
                          <SelectItem value="subcategory">Subcategory</SelectItem>
                          <SelectItem value="name">Item Name/Desc {mapping.required && '*'}</SelectItem>
                          <SelectItem value="make_model">Make/Model/Type</SelectItem>
                          <SelectItem value="serial">Serial Number</SelectItem>
                          <SelectItem value="size">Size</SelectItem>
                          <SelectItem value="location">Storage Location {mapping.required && '*'}</SelectItem>
                          <SelectItem value="condition">Condition {mapping.required && '*'}</SelectItem>
                          <SelectItem value="mfg_date">Manufacture Date</SelectItem>
                          <SelectItem value="exp_date">Expiration Date</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="text-center space-y-2 mb-6">
                <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Ready to Import</h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                  Your file has been validated. Review the summary of changes to the inventory database.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-muted/40 border rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-1">124</div>
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">New Items</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Generated IDs</div>
                </div>
                <div className="bg-muted/40 border rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">12</div>
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Updated</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Matched Serials</div>
                </div>
                <div className="bg-muted/40 border rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-1">2</div>
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Skipped</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Missing required fields</div>
                </div>
              </div>

              <div className="bg-orange-500/10 border border-orange-200/50 rounded-lg p-3 flex gap-3 text-sm text-orange-700 dark:text-orange-400">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p><strong>Row 45:</strong> Skipped. Invalid storage location "Trunk".</p>
                  <p><strong>Row 82:</strong> Skipped. Missing "Item Name".</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="sm:justify-between border-t pt-4">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <div className="flex gap-2">
            {step === 2 && (
              <>
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)} data-testid="button-verify-inventory-mapping">Verify & Continue</Button>
              </>
            )}
            {step === 3 && (
              <>
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button className="bg-green-600 hover:bg-green-700" onClick={() => setOpen(false)} data-testid="button-complete-inventory-import">Complete Import</Button>
              </>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}