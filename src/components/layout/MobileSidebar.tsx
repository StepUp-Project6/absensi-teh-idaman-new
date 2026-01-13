import { useNavigate, useLocation } from "react-router-dom";
import { Store, ClipboardList, LogOut, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import teaLeavesHeader from "@/assets/tea-leaves-header.png";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  { title: "List Outlet", url: "/outlets", icon: Store },
  { title: "Data Absensi", url: "/absensi", icon: ClipboardList },
];

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onClose();
    navigate("/login");
  };

  const handleNavigate = (url: string) => {
    navigate(url);
    onClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-full w-[80%] max-w-sm bg-primary z-50 flex flex-col overflow-hidden">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${teaLeavesHeader})` }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="p-4 flex items-center justify-between border-b border-primary-foreground/20">
            <h1 className="text-xl font-bold tracking-tight text-primary-foreground">Téh Idaman</h1>
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/10"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const isActive = location.pathname.startsWith(item.url);
                return (
                  <li key={item.title}>
                    <button
                      onClick={() => handleNavigate(item.url)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                          : "text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-primary-foreground/20">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors bg-white/10 text-primary-foreground hover:bg-red-500/20 hover:text-red-200 text-left font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
