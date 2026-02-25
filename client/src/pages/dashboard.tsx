import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle, Shield, Package, Users, ArrowRightLeft, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Total Inventory</p>
              <h3 className="text-3xl font-bold" data-testid="text-total-inventory">4,289</h3>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Currently Issued</p>
              <h3 className="text-3xl font-bold" data-testid="text-currently-issued">1,842</h3>
            </div>
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Active Personnel</p>
              <h3 className="text-3xl font-bold" data-testid="text-active-personnel">314</h3>
            </div>
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Recent Activity</p>
              <h3 className="text-3xl font-bold" data-testid="text-recent-activity">28</h3>
              <p className="text-xs text-muted-foreground mt-1">Transactions today</p>
            </div>
            <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-destructive/20 shadow-sm">
          <CardHeader className="bg-destructive/5 border-b border-destructive/10 pb-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-destructive mr-2" />
              <CardTitle className="text-destructive">Critical Alerts</CardTitle>
            </div>
            <CardDescription>Items expired or expiring within 30 days.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[
                { type: "Ballistic Vest", id: "BV-8842", assignedTo: "Ofc. Smith (Badge 142)", expires: "Expired 2 days ago", status: "expired" },
                { type: "OC Spray", id: "OC-1029", assignedTo: "Sgt. Davis (Badge 88)", expires: "Expiring in 5 days", status: "critical" },
                { type: "Ballistic Vest", id: "BV-7731", assignedTo: "Ofc. Jones (Badge 201)", expires: "Expiring in 12 days", status: "warning" },
                { type: "OC Spray", id: "OC-4021", assignedTo: "Storage A", expires: "Expiring in 14 days", status: "warning" },
              ].map((alert, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors" data-testid={`alert-item-${i}`}>
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 ${
                      alert.status === 'expired' ? 'bg-destructive' : 
                      alert.status === 'critical' ? 'bg-orange-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium">{alert.type} <span className="font-mono text-muted-foreground ml-1">{alert.id}</span></p>
                      <p className="text-xs text-muted-foreground mt-0.5">Assigned to: {alert.assignedTo}</p>
                    </div>
                  </div>
                  <Badge variant={alert.status === 'expired' ? 'destructive' : 'outline'} className={alert.status !== 'expired' ? 'border-orange-500 text-orange-600' : ''}>
                    {alert.expires}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-muted-foreground mr-2" />
              <CardTitle>Recent Transactions</CardTitle>
            </div>
            <CardDescription>Latest issuance and return activity.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[
                { action: "Issue", item: "Glock 17 Gen 5", serial: "GLK9921", person: "Ofc. Miller", time: "10 mins ago" },
                { action: "Return", item: "Duty Belt", serial: "-", person: "Sgt. Davis", time: "1 hour ago" },
                { action: "Issue", item: "Radio", serial: "RAD-204", person: "Ofc. Wilson", time: "2 hours ago" },
                { action: "Return", item: "TASER 7", serial: "XX0991", person: "Det. Brown", time: "3 hours ago" },
                { action: "Issue", item: "Sworn Duty Uniform (L)", serial: "-", person: "Ofc. Miller", time: "3 hours ago" },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors" data-testid={`tx-item-${i}`}>
                  <div className="flex items-center">
                    <Badge variant="outline" className={`mr-3 ${tx.action === 'Issue' ? 'bg-blue-500/10 text-blue-600 border-blue-200' : 'bg-green-500/10 text-green-600 border-green-200'}`}>
                      {tx.action}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">{tx.item} {tx.serial !== '-' && <span className="font-mono text-muted-foreground ml-1 text-xs">{tx.serial}</span>}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{tx.person}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{tx.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}