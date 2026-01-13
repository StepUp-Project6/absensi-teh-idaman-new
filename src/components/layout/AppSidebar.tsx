import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Store, ClipboardList, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface AppSidebarProps {
  className?: string;
}

const menuItems = [
  { title: "List Outlet", url: "/outlets", icon: Store },
  { title: "Data Absensi", url: "/absensi", icon: ClipboardList },
];

export function AppSidebar({ className }: AppSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <aside className={cn(
      "hidden md:flex flex-col min-h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 relative",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Collapse Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-6 z-10 h-6 w-6 rounded-full bg-sidebar border border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </Button>

      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border flex items-center justify-center">
        {collapsed ? (
          <span className="text-xl font-bold">T</span>
        ) : (
          <h1 className="text-xl font-bold tracking-tight">Téh Idaman</h1>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname.startsWith(item.url);
            return (
              <li key={item.title}>
                <button
                  onClick={() => navigate(item.url)}
                  title={collapsed ? item.title : undefined}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-left",
                    collapsed && "justify-center",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                      : "hover:bg-sidebar-accent/50"
                  )}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && <span>{item.title}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-2 border-t border-sidebar-border">
        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors hover:bg-destructive/20 text-left",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
