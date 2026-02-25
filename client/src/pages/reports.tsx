import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, BarChart3, Users, Archive, History } from "lucide-react";

export default function Reports() {
  const reports = [
    {
      title: "Who Has What Issued",
      description: "Comprehensive list of all currently issued equipment by personnel.",
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: "Return History",
      description: "Filterable log of all returned items, including dates, conditions, and receiving quartermaster.",
      icon: History,
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      title: "Storage Snapshot",
      description: "Current inventory counts and locations across Storage A, B, and C.",
      icon: Archive,
      color: "text-amber-500",
      bg: "bg-amber-500/10"
    },
    {
      title: "Expiration Audit",
      description: "List of all time-sensitive gear (OC Spray, Ballistic Vests) and their expiration status.",
      icon: FileText,
      color: "text-destructive",
      bg: "bg-destructive/10"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">System Reports</h2>
        <p className="text-muted-foreground text-sm">Generate and export inventory and personnel reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${report.bg}`}>
                    <report.icon className={`w-6 h-6 ${report.color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <CardDescription className="mt-1">{report.description}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm" data-testid={`button-view-report-${i}`}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button size="sm" data-testid={`button-export-report-${i}`}>
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}