
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Pencil, Trash2, CalendarIcon, Store, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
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

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { MobileSidebar } from "@/components/layout/MobileSidebar";
import teaLeavesHeader from "@/assets/tea-leaves-header.png";
import { outlets, absensiData } from "@/lib/dummyData";

const ITEMS_PER_PAGE = 8;


export default function DataAbsensi() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOutlet, setSelectedOutlet] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<number | null>(null);


  const filteredAbsensi = absensiData.filter((item) => {
    const matchSearch =
      item.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.outlet.toLowerCase().includes(searchQuery.toLowerCase());
    const matchOutlet = selectedOutlet === "all" || item.outlet === selectedOutlet;
    return matchSearch && matchOutlet;
  });

  const totalPages = Math.ceil(filteredAbsensi.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedAbsensi = filteredAbsensi.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset page when filters change
  if (currentPage > 1 && paginatedAbsensi.length === 0 && totalPages > 0) {
    setCurrentPage(1);
  }


  return (
    <div className="min-h-screen bg-muted flex">
      {/* Desktop Sidebar */}


      {/* Mobile Sidebar */}
      <MobileSidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 min-w-0 min-h-screen bg-card">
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

            {/* Title */}
            {/* Title */}
            <div className="w-full flex items-center justify-center p-4 pb-8">
              <h2 className="text-xl md:text-2xl font-bold text-primary-foreground text-center">Data Absensi</h2>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
          {/* Filters */}
          <div className="bg-card rounded-xl p-4 shadow-card mb-6 border border-border">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Cari nama atau outlet..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10"
                />
              </div>

              {/* Outlet Filter */}
              <Select value={selectedOutlet} onValueChange={(value) => {
                setSelectedOutlet(value);
                setCurrentPage(1);
              }}>

                <SelectTrigger>
                  <Store className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Pilih Outlet" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Outlet</SelectItem>
                  {outlets.map((outlet) => (
                    <SelectItem key={outlet.id} value={outlet.name}>
                      {outlet.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Date Picker */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !selectedDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP", { locale: id }) : <span>Pilih Tanggal</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Table Container with Horizontal Scroll */}
          <div className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold whitespace-nowrap">Nama Karyawan</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap">Outlet</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap">Check In</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap">Check Out</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap">Status Absen</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap">Status Lokasi</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap">Catatan</TableHead>
                  <TableHead className="font-semibold whitespace-nowrap text-center">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedAbsensi.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground whitespace-nowrap">
                      Tidak ada data absensi ditemukan
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedAbsensi.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium whitespace-nowrap">{item.employeeName}</TableCell>
                      <TableCell className="whitespace-nowrap">{item.outlet}</TableCell>
                      <TableCell className="whitespace-nowrap">{item.checkIn}</TableCell>
                      <TableCell className="whitespace-nowrap">{item.checkOut}</TableCell>
                      <TableCell className="whitespace-nowrap">
                        <Badge
                          variant={item.statusAbsen === "tepat_waktu" ? "default" : "destructive"}
                          className={cn(
                            item.statusAbsen === "tepat_waktu"
                              ? "bg-success text-success-foreground hover:bg-success/90"
                              : ""
                          )}
                        >
                          {item.statusAbsen === "tepat_waktu" ? "Tepat Waktu" : "Terlambat"}
                        </Badge>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <Badge
                          variant={item.statusLokasi === "sesuai" ? "default" : "destructive"}
                          className={cn(
                            item.statusLokasi === "sesuai"
                              ? "bg-success text-success-foreground hover:bg-success/90"
                              : ""
                          )}
                        >
                          {item.statusLokasi === "sesuai" ? "Sesuai" : "Tidak Sesuai"}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate whitespace-nowrap">{item.catatan}</TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                            onClick={() => navigate(`/absensi/${item.id}/edit`)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => setDeletingId(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-4">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        isActive={currentPage === page}
                        onClick={() => setCurrentPage(page)}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </div>

      <AlertDialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Data Absensi</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah anda yakin ingin menghapus data absensi ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90"
              onClick={() => {
                console.log("Deleted absensi", deletingId);
                setDeletingId(null);
                toast.success("Data absensi berhasil dihapus");
              }}
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div >

  );
}
