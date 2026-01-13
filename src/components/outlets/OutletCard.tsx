import { Store, ChevronRight, MapPin, Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface OutletCardProps {
  name: string;
  address: string;
  employeeCount: number;
  shiftCount: number;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function OutletCard({ name, address, employeeCount, shiftCount, onClick, className, style }: OutletCardProps) {
  return (
    <button
      onClick={onClick}
      style={style}
      className={cn(
        "w-full bg-card rounded-xl p-4 lg:p-5 shadow-card hover:shadow-card-hover",
        "flex flex-col sm:flex-row items-start sm:items-center gap-4 text-left transition-all duration-200",
        "hover:translate-y-[-2px] active:scale-[0.99]",
        "group h-full border border-border",
        className
      )}
    >
      <div className="flex items-center gap-4 w-full">
        {/* Icon */}
        <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl bg-secondary flex items-center justify-center shrink-0">
          <Store className="w-6 h-6 lg:w-8 lg:h-8 text-primary" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <h3 className="font-semibold text-foreground text-base lg:text-lg truncate">
              {name}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground mt-0.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="text-sm truncate">{address}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-foreground/80">
            <div className="flex items-center gap-1.5 bg-muted px-2.5 py-1 rounded-md">
              <Users className="w-3.5 h-3.5 text-primary" />
              <span>{employeeCount} Karyawan</span>
            </div>
            <div className="flex items-center gap-1.5 bg-muted px-2.5 py-1 rounded-md">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>{shiftCount} Shift</span>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 hidden sm:block ml-auto shrink-0" />
      </div>
    </button>
  );
}
