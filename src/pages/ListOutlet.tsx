import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Menu } from "lucide-react";
import { OutletCard } from "@/components/outlets/OutletCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MobileSidebar } from "@/components/layout/MobileSidebar";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import teaLeavesHeader from "@/assets/tea-leaves-header.png";
import { outlets } from "@/lib/dummyData";

const ITEMS_PER_PAGE = 8;


export default function ListOutlet() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);


  const filteredOutlets = outlets.filter(
    (outlet) =>
      outlet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      outlet.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredOutlets.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedOutlets = filteredOutlets.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset page when filters change
  if (currentPage > 1 && paginatedOutlets.length === 0 && totalPages > 0) {
    setCurrentPage(1);
  }


  return (
    <div className="min-h-screen bg-muted flex">
      {/* Desktop Sidebar */}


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

            {/* Title */}
            {/* Title */}
            <div className="w-full flex items-center justify-center p-4 pb-8">
              <h2 className="text-xl md:text-2xl font-bold text-primary-foreground text-center">List Outlet</h2>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
            <Button className="gap-2 shrink-0" onClick={() => navigate("/outlets/add")}>
              <Plus className="w-4 h-4" />
              Tambah Outlet
            </Button>

            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari Outlet"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-10 bg-card"
              />

            </div>
          </div>

          {/* Outlet Grid - responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {paginatedOutlets.map((outlet, index) => (
              <OutletCard
                key={outlet.id}
                name={outlet.name}
                address={outlet.address}
                employeeCount={5}
                shiftCount={4}
                onClick={() => navigate(`/outlets/${outlet.id}`)}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              />
            ))}
          </div>

          {filteredOutlets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Tidak ada outlet ditemukan</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    // Start logic for ellipsis if too many pages
                    // For now, let's keep it simple or implement a window if needed
                    // Given 40 items and 8 per page = 5 pages, no need for complex logic yet
                    return (
                      <PaginationItem key={page}>
                        <PaginationLink
                          isActive={currentPage === page}
                          onClick={() => setCurrentPage(page)}
                          className="cursor-pointer"
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}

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
    </div>
  );
}

