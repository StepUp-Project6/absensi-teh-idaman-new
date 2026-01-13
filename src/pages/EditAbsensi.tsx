
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, Save, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { absensiData, outlets } from "@/lib/dummyData";
import teaLeavesHeader from "@/assets/tea-leaves-header.png";

const formSchema = z.object({
    employeeName: z.string().min(2, {
        message: "Nama karyawan harus diisi.",
    }),
    outlet: z.string().min(1, {
        message: "Outlet harus dipilih.",
    }),
    checkIn: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
        message: "Format waktu harus HH:MM",
    }),
    checkOut: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
        message: "Format waktu harus HH:MM",
    }),
    statusAbsen: z.enum(["tepat_waktu", "terlambat"]),
    statusLokasi: z.enum(["sesuai", "tidak_sesuai"]),
    catatan: z.string().optional(),
});

export default function EditAbsensi() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const absensi = useMemo(() => {
        return absensiData.find(a => a.id === Number(id));
    }, [id]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            employeeName: "",
            outlet: "",
            checkIn: "",
            checkOut: "",
            statusAbsen: "tepat_waktu",
            statusLokasi: "sesuai",
            catatan: "",
        },
    });

    // Reset form when data is loaded
    useEffect(() => {
        if (absensi) {
            form.reset({
                employeeName: absensi.employeeName,
                outlet: absensi.outlet,
                checkIn: absensi.checkIn,
                checkOut: absensi.checkOut,
                statusAbsen: absensi.statusAbsen,
                statusLokasi: absensi.statusLokasi,
                catatan: absensi.catatan === "-" ? "" : absensi.catatan,
            });
        }
    }, [absensi, form]);

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast.success("Data absensi berhasil diperbarui");

        setTimeout(() => {
            navigate("/absensi");
        }, 1000);
    }

    if (!absensi) {
        return <div>Data absensi tidak ditemukan</div>;
    }

    return (
        <div className="min-h-screen bg-muted flex">
            <MobileSidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

            <div className="flex-1 min-h-screen bg-card">
                {/* Header */}
                <header className="relative gradient-header overflow-hidden min-h-[140px] flex flex-col justify-between">
                    <div
                        className="absolute inset-0 opacity-30 bg-cover bg-right"
                        style={{ backgroundImage: `url(${teaLeavesHeader})` }}
                    />
                    <div className="relative z-10 w-full flex-1 flex flex-col">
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

                        <div className="w-full flex items-center justify-center relative p-4 pb-8">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute left-4 text-primary-foreground bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 w-10 h-10 md:w-12 md:h-12 shadow-sm rounded-xl"
                                onClick={() => navigate("/absensi")}
                            >
                                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
                            </Button>
                            <h2 className="text-xl md:text-2xl font-bold text-primary-foreground text-center px-12">Edit Absensi</h2>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="p-4 md:p-6 lg:p-8 space-y-6">
                    <div className="bg-card rounded-xl p-6 shadow-card border border-border max-w-2xl mx-auto">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="employeeName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Karyawan</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Nama Karyawan" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="outlet"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Outlet</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih Outlet" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {outlets.map((outlet) => (
                                                        <SelectItem key={outlet.id} value={outlet.name}>
                                                            {outlet.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="checkIn"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Check In</FormLabel>
                                                <FormControl>
                                                    <Input type="time" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="checkOut"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Check Out</FormLabel>
                                                <FormControl>
                                                    <Input type="time" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="statusAbsen"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Status Absen</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Pilih Status" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="tepat_waktu">Tepat Waktu</SelectItem>
                                                        <SelectItem value="terlambat">Terlambat</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="statusLokasi"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Status Lokasi</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Pilih Status" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="sesuai">Sesuai</SelectItem>
                                                        <SelectItem value="tidak_sesuai">Tidak Sesuai</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="catatan"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Catatan</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="Catatan (opsional)" className="min-h-[100px]" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="flex justify-end gap-3 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => navigate("/absensi")}
                                    >
                                        Batal
                                    </Button>
                                    <Button type="submit" className="gap-2">
                                        <Save className="w-4 h-4" />
                                        Simpan Perubahan
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    );
}
