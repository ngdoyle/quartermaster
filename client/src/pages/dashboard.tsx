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
              <h3 className="text-3xl font-bold" data-testid="text-total-inventory">0</h3>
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
              <h3 className="text-3xl font-bold" data-testid="text-currently-issued">0</h3>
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
              <h3 className="text-3xl font-bold" data-testid="text-active-personnel">0</h3>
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
              <h3 className="text-3xl font-bold" data-testid="text-recent-activity">0</h3>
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
              {/* Empty state for alerts */}
              <div className="p-8 text-center text-muted-foreground flex flex-col items-center justify-center">
                <AlertCircle className="w-12 h-12 mb-3 text-muted" />
                <p>No critical alerts.</p>
                <p className="text-xs mt-1">Items nearing expiration will appear here.</p>
              </div>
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
              {/* Empty state for recent transactions */}
              <div className="p-8 text-center text-muted-foreground flex flex-col items-center justify-center">
                <Clock className="w-12 h-12 mb-3 text-muted" />
                <p>No transactions yet.</p>
                <p className="text-xs mt-1">Issue or return items to see activity here.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}