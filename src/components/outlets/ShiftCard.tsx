import { Clock, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShiftCardProps {
  name: string;
  startTime: string;
  endTime: string;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function ShiftCard({ name, startTime, endTime, onEdit, onDelete, className, style }: ShiftCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "w-full bg-card rounded-xl p-4 shadow-card",
        "flex items-center gap-4 transition-all duration-200",
        "hover:shadow-card-hover",
        className
      )}
    >
      {/* Icon */}
      <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
        <Clock className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground">{name}</h4>
        <p className="text-sm text-muted-foreground mt-0.5">
          {startTime} - {endTime}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="icon-sm" 
          className="text-warning hover:bg-warning/10"
          onClick={onEdit}
        >
          <Pencil className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon-sm" 
          className="text-destructive hover:bg-destructive/10"
          onClick={onDelete}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
