import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  PackageSearch, 
  ArrowRightLeft, 
  FileBarChart, 
  Settings, 
  LogOut,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Users, label: "Personnel", href: "/people" },
    { icon: PackageSearch, label: "Inventory", href: "/inventory" },
    { icon: ArrowRightLeft, label: "Issue & Return", href: "/issue-return" },
    { icon: FileBarChart, label: "Reports", href: "/reports" },
  ];

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col flex-shrink-0 transition-all duration-300 z-10">
        <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
          <ShieldCheck className="w-6 h-6 text-sidebar-primary mr-3" />
          <h1 className="font-bold text-sidebar-foreground text-lg tracking-tight">QM COMMAND</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <div className="mb-2 px-3 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
            Operations
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a
                    data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={cn(
                      "flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                      isActive 
                        ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                    )}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    {item.label}
                  </a>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 mb-2 px-3 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
            Administration
          </div>
          <nav className="space-y-1">
            <Link href="/admin">
              <a
                data-testid="nav-link-admin"
                className={cn(
                  "flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                  location === "/admin"
                    ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <Settings className="w-4 h-4 mr-3" />
                Admin Settings
              </a>
            </Link>
          </nav>
        </div>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center mb-4 px-2">
            <div className="w-8 h-8 rounded bg-sidebar-accent flex items-center justify-center text-sidebar-foreground font-bold text-sm">
              JD
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-sidebar-foreground truncate">Officer Doe</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">Quartermaster</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent" data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-muted/30">
        <header className="h-16 flex items-center justify-between px-8 border-b bg-card">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {navItems.find(i => i.href === location)?.label || (location === '/admin' ? 'Admin Settings' : 'Overview')}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}