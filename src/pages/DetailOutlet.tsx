import { useState, useMemo } from "react";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Store, MoreVertical, Plus, Menu, Edit, Trash } from "lucide-react";
import { EmployeeCard } from "@/components/outlets/EmployeeCard";
import { ShiftCard } from "@/components/outlets/ShiftCard";
import { Button } from "@/components/ui/button";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { getOutletDetails } from "@/lib/dummyData";

import { AddEmployeeDialog } from "@/components/dialogs/AddEmployeeDialog";
import { AddShiftDialog } from "@/components/dialogs/AddShiftDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import teaLeavesHeader from "@/assets/tea-leaves-header.png";

export default function DetailOutlet() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [showAddShift, setShowAddShift] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [deletingEmployeeId, setDeletingEmployeeId] = useState<number | null>(null);
  const [deletingShiftId, setDeletingShiftId] = useState<number | null>(null);

  const outletData = useMemo(() => {
    return getOutletDetails(Number(id));
  }, [id]);

  if (!outletData) {
    return <div>Outlet not found</div>;
  }

  return (
    <div className="min-h-screen bg-muted flex">
      {/* Mobile Sidebar */}
      <MobileSidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 min-h-screen bg-card">
        {/* Header */}
        <header className="relative gradient-header overflow-hidden min-h-[140px] flex flex-col justify-between">
          <div
            className="absolute inset-0 opacity-30 bg-cover bg-right"
            style={{ backgroundImage: `url(${teaLeavesHeader})` }}
          />
          <div className="relative z-10 w-full flex-1 flex flex-col">
            {/* Top Bar */}
            <div className="flex items-center justify-between p-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-primary-foreground bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 w-10 h-10 md:w-12 md:h-12 shadow-sm rounded-xl shrink-0"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6 md:w-8 md:h-8" />
              </Button>
              <div className="text-primary-foreground">
                <h1 className="text-xl font-bold tracking-tight">Téh Idaman</h1>
              </div>
            </div>

            {/* Title with Back Button */}
            {/* Title with Back Button */}
            <div className="w-full flex items-center justify-center relative p-4 pb-8">
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 text-primary-foreground bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 w-10 h-10 md:w-12 md:h-12 shadow-sm rounded-xl"
                onClick={() => navigate("/outlets")}
              >
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
              </Button>
              <h2 className="text-xl md:text-2xl font-bold text-primary-foreground text-center px-12">Detail Outlet</h2>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
          {/* Outlet Info Card */}
          <div className="bg-card rounded-xl p-4 shadow-card mb-6 flex items-center gap-4 border border-border">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
              <Store className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground">{outletData.name}</h3>
              <p className="text-sm text-muted-foreground">{outletData.address}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground shrink-0">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate(`/outlets/${id}/edit`)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive" onClick={() => setShowDeleteAlert(true)}>
                  <Trash className="w-4 h-4 mr-2" />
                  Hapus
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Responsive Grid Layout for Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Employees Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Data Karyawan</h3>
                <Button size="sm" className="gap-2" onClick={() => setShowAddEmployee(true)}>
                  <Plus className="w-4 h-4" />
                  Tambah Karyawan
                </Button>
              </div>
              <div className="space-y-3">
                {outletData.employees.map((employee, index) => (
                  <EmployeeCard
                    key={employee.id}
                    name={employee.name}
                    onEdit={() => navigate(`/outlets/${id}/employees/${employee.id}/edit`)}
                    onDelete={() => setDeletingEmployeeId(employee.id)}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))}
              </div>
            </section>

            {/* Shifts Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Data Shift</h3>
                <Button size="sm" className="gap-2" onClick={() => setShowAddShift(true)}>
                  <Plus className="w-4 h-4" />
                  Tambah Shift
                </Button>
              </div>
              <div className="space-y-3">
                {outletData.shifts.map((shift, index) => (
                  <ShiftCard
                    key={shift.id}
                    name={shift.name}
                    startTime={shift.startTime}
                    endTime={shift.endTime}
                    onEdit={() => navigate(`/outlets/${id}/shifts/${shift.id}/edit`)}
                    onDelete={() => setDeletingShiftId(shift.id)}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <AddEmployeeDialog open={showAddEmployee} onOpenChange={setShowAddEmployee} />
      <AddShiftDialog open={showAddShift} onOpenChange={setShowAddShift} />

      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah anda yakin ingin menghapus outlet ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90"
              onClick={() => {
                // Here you would typically call an API to delete
                console.log("Deleted outlet", id);
                navigate("/outlets");
              }}
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!deletingEmployeeId} onOpenChange={(open) => !open && setDeletingEmployeeId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Karyawan</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah anda yakin ingin menghapus data karyawan ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90"
              onClick={() => {
                console.log("Deleted employee", deletingEmployeeId);
                setDeletingEmployeeId(null);
                toast.success("Karyawan berhasil dihapus");
              }}
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!deletingShiftId} onOpenChange={(open) => !open && setDeletingShiftId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Shift</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah anda yakin ingin menghapus shift ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90"
              onClick={() => {
                console.log("Deleted shift", deletingShiftId);
                setDeletingShiftId(null);
                toast.success("Shift berhasil dihapus");
              }}
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

