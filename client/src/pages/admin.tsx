import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, Users, Settings2, Plus } from "lucide-react";
import { AddUserModal } from "@/components/add-user-modal";

const mockUsers: any[] = [];

export default function Admin() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Administration</h2>
          <p className="text-muted-foreground text-sm">Manage system access, roles, and configuration.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
              <div className="space-y-1">
                <CardTitle className="text-lg flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  System Users
                </CardTitle>
                <CardDescription>Manage application access and roles.</CardDescription>
              </div>
              <AddUserModal>
                <Button size="sm" data-testid="button-add-user">
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </AddUserModal>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Name</TableHead>
                    <TableHead>Username</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center">
                          <p>No system users found</p>
                          <p className="text-xs mt-1">Use the Add User button to create accounts</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    mockUsers.map((user) => (
                      <TableRow key={user.id} data-testid={`row-admin-user-${user.id}`}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell className="font-mono text-xs">{user.username}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            user.role === 'Admin' ? 'border-destructive text-destructive' : 
                            user.role === 'Quartermaster' ? 'border-primary text-primary' : 'border-muted-foreground text-muted-foreground'
                          }>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.status}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <ShieldAlert className="w-5 h-5 mr-2 text-destructive" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Session Timeout</h4>
                <p className="text-xs text-muted-foreground">Currently set to 30 minutes of inactivity.</p>
                <Button variant="outline" size="sm" className="w-full">Configure</Button>
              </div>
              <div className="space-y-2 pt-4 border-t">
                <h4 className="text-sm font-medium">Audit Logs</h4>
                <p className="text-xs text-muted-foreground">View immutable transaction logs for compliance.</p>
                <Button variant="outline" size="sm" className="w-full">View Logs</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Settings2 className="w-5 h-5 mr-2" />
                System Config
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Storage Locations</h4>
                <p className="text-xs text-muted-foreground">Storage A, Storage B, Storage C</p>
                <Button variant="outline" size="sm" className="w-full">Manage Locations</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}