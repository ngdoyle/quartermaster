import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus, MoreHorizontal, Upload } from "lucide-react";
import { ImportPersonnelModal } from "@/components/import-personnel-modal";
import { AddPersonnelModal } from "@/components/add-personnel-modal";

const mockPeople: any[] = [
];

export default function People() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Personnel Directory</h2>
          <p className="text-muted-foreground text-sm">Manage officers and employees and view their assigned equipment.</p>
        </div>
        <div className="flex gap-2">
          <ImportPersonnelModal>
            <Button variant="outline" data-testid="button-import-personnel">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
          </ImportPersonnelModal>
          <AddPersonnelModal>
            <Button data-testid="button-add-person">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Personnel
            </Button>
          </AddPersonnelModal>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, badge, or unit..."
              className="pl-9"
              data-testid="input-search-people"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Name</TableHead>
                <TableHead>Badge / ID</TableHead>
                <TableHead>Role Type</TableHead>
                <TableHead>Specialty Unit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Issued Items</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPeople.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <p>No personnel records found</p>
                      <p className="text-xs mt-1">Use the Import button to add personnel</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                mockPeople.map((person) => (
                  <TableRow key={person.id} data-testid={`row-person-${person.id}`}>
                    <TableCell className="font-medium">{person.name}</TableCell>
                    <TableCell className="font-mono text-sm">{person.badge}</TableCell>
                    <TableCell>{person.role}</TableCell>
                    <TableCell>
                      {person.unit !== "Patrol" && person.unit !== "Communications" ? (
                        <Badge variant="outline" className="bg-primary/5">{person.unit}</Badge>
                      ) : (
                        person.unit
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={person.status === 'Active' ? 'default' : 'secondary'} className={person.status === 'Active' ? 'bg-green-500 hover:bg-green-600' : ''}>
                        {person.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">{person.itemsCount}</TableCell>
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