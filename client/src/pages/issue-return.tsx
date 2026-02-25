import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, ArrowLeft, Search, ScanBarcode } from "lucide-react";

export default function IssueReturn() {
  const [activeTab, setActiveTab] = useState("issue");

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Issue & Return Equipment</h2>
        <p className="text-muted-foreground text-sm">Process transactions to assign or receive gear.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14 mb-8">
          <TabsTrigger value="issue" className="text-base data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-blue-200" data-testid="tab-issue">
            <ArrowRight className="w-4 h-4 mr-2" />
            Issue Equipment
          </TabsTrigger>
          <TabsTrigger value="return" className="text-base data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-green-200" data-testid="tab-return">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Receive Return
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="issue">
          <Card className="border-blue-100 shadow-md">
            <CardHeader className="bg-blue-50/50 border-b border-blue-100">
              <CardTitle>Issue Equipment to Personnel</CardTitle>
              <CardDescription>Scan or search items to issue them to an active officer or employee.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Assign To (Personnel)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Search personnel..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="142">Miller, James (Badge 142)</SelectItem>
                      <SelectItem value="88">Davis, Sarah (Badge 88)</SelectItem>
                      <SelectItem value="201">Smith, Robert (Badge 201)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <Label>Scan Item or Serial Number</Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <ScanBarcode className="absolute left-2.5 top-2.5 h-5 w-5 text-muted-foreground" />
                      <Input placeholder="Scan barcode or type serial..." className="pl-10 h-10 text-lg font-mono" data-testid="input-scan-issue" />
                    </div>
                    <Button variant="outline" className="h-10">Search</Button>
                  </div>
                </div>

                {/* Staged Items Mock UI */}
                <div className="mt-6 border rounded-md overflow-hidden">
                  <div className="bg-muted px-4 py-2 border-b text-sm font-medium flex justify-between">
                    <span>Items to Issue</span>
                    <span className="text-muted-foreground">0 selected</span>
                  </div>
                  <div className="p-8 text-center text-muted-foreground text-sm flex flex-col items-center">
                    <PackageIcon className="w-12 h-12 mb-3 text-muted" />
                    <p>No items scanned yet.</p>
                    <p className="text-xs mt-1">Scan items above to add them to this issuance.</p>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button className="bg-blue-600 hover:bg-blue-700" size="lg" disabled data-testid="button-complete-issue">
                    Complete Issuance
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="return">
          <Card className="border-green-100 shadow-md">
            <CardHeader className="bg-green-50/50 border-b border-green-100">
              <CardTitle>Receive Returned Equipment</CardTitle>
              <CardDescription>Process items being returned to storage.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Returning Personnel</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Search personnel..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="142">Miller, James (Badge 142)</SelectItem>
                      <SelectItem value="88">Davis, Sarah (Badge 88)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <Label>Scan Item or Serial Number</Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <ScanBarcode className="absolute left-2.5 top-2.5 h-5 w-5 text-muted-foreground" />
                      <Input placeholder="Scan barcode or type serial..." className="pl-10 h-10 text-lg font-mono" data-testid="input-scan-return" />
                    </div>
                    <Button variant="outline" className="h-10">Search</Button>
                  </div>
                </div>

                 {/* Staged Items Mock UI */}
                 <div className="mt-6 border rounded-md overflow-hidden">
                  <div className="bg-muted px-4 py-2 border-b text-sm font-medium flex justify-between">
                    <span>Items to Return</span>
                    <span className="text-muted-foreground">0 selected</span>
                  </div>
                  <div className="p-8 text-center text-muted-foreground text-sm flex flex-col items-center">
                    <PackageIcon className="w-12 h-12 mb-3 text-muted" />
                    <p>No items scanned yet.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                   <div className="space-y-2">
                    <Label>Return Location</Label>
                    <Select defaultValue="storage_a">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="storage_a">Storage A</SelectItem>
                        <SelectItem value="storage_b">Storage B</SelectItem>
                        <SelectItem value="storage_c">Storage C (Armory)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Overall Condition on Return</Label>
                    <Select defaultValue="good">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor / Damaged</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button className="bg-green-600 hover:bg-green-700" size="lg" disabled data-testid="button-complete-return">
                    Complete Return
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Simple package icon for empty state
function PackageIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m7.5 4.27 9 5.15" />
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}