import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Filter, MoreHorizontal, Upload } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ImportInventoryModal } from "@/components/import-inventory-modal";
import { AddInventoryModal } from "@/components/add-inventory-modal";

const mockInventory: any[] = [
];

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Inventory Management</h2>
          <p className="text-muted-foreground text-sm">Manage equipment, uniforms, and gear across all storage locations.</p>
        </div>
        <div className="flex gap-2">
          <ImportInventoryModal>
            <Button variant="outline" data-testid="button-import-inventory">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
          </ImportInventoryModal>
          <AddInventoryModal>
            <Button data-testid="button-add-item">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </AddInventoryModal>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by item, serial, or category..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search-inventory"
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="firearms">Firearms</SelectItem>
                  <SelectItem value="uniforms">Uniforms</SelectItem>
                  <SelectItem value="gear">Duty Gear</SelectItem>
                  <SelectItem value="less-lethal">Less-Lethal</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="storage">In Storage</SelectItem>
                  <SelectItem value="issued">Issued</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" title="More filters">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Serial/Size</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location/Assigned</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInventory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <p>No inventory items found</p>
                      <p className="text-xs mt-1">Use the Import button to add items</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                mockInventory.map((item) => (
                  <TableRow key={item.id} data-testid={`row-inventory-${item.id}`}>
                    <TableCell className="font-medium">{item.item}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{item.category}</span>
                        <span className="text-xs text-muted-foreground">{item.subcategory}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{item.serial || item.size || "-"}</TableCell>
                    <TableCell>
                      <Badge variant={item.status === 'Issued' ? 'default' : 'secondary'} className={item.status === 'Issued' ? 'bg-blue-500 hover:bg-blue-600' : ''}>
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell>{item.condition}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}