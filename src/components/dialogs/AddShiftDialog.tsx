import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface AddShiftDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddShiftDialog({ open, onOpenChange }: AddShiftDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    startTime: "",
    endTime: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Berhasil!",
      description: "Shift berhasil ditambahkan",
    });
    onOpenChange(false);
    setFormData({ name: "", startTime: "", endTime: "" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Tambah Shift</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-5 pt-4">
          <div className="space-y-2">
            <Label htmlFor="shift-name" className="text-sm font-medium">
              Nama Shift
            </Label>
            <Input
              id="shift-name"
              placeholder="Masukkan nama shift"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time" className="text-sm font-medium">
                Jam Mulai
              </Label>
              <Input
                id="start-time"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-time" className="text-sm font-medium">
                Jam Selesai
              </Label>
              <Input
                id="end-time"
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
          </div>

          <Button type="submit" className="w-full mt-6">
            Tambah Shift
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
