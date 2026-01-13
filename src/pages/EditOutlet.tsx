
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
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { getOutletDetails } from "@/lib/dummyData";
import teaLeavesHeader from "@/assets/tea-leaves-header.png";

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Nama outlet harus memiliki minimal 2 karakter.",
    }),
    address: z.string().min(5, {
        message: "Alamat harus memiliki minimal 5 karakter.",
    }),
    coordinates: z.string().min(1, {
        message: "Koordinat lokasi harus diisi.",
    }),
});

export default function EditOutlet() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const outletData = useMemo(() => {
        return getOutletDetails(Number(id));
    }, [id]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            address: "",
            coordinates: "",
        },
    });

    // Reset form when data is loaded
    useEffect(() => {
        if (outletData) {
            form.reset({
                name: outletData.name,
                address: outletData.address,
                coordinates: outletData.coordinates || "",
            });
        }
    }, [outletData, form]);

    function onSubmit(values: z.infer<typeof formSchema>) {
        // In a real app, this would be an API call
        console.log(values);
        toast.success("Outlet berhasil diperbarui");

        // Simulate API delay
        setTimeout(() => {
            navigate(`/outlets/${id}`);
        }, 1000);
    }

    if (!outletData) {
        return <div>Outlet tidak ditemukan</div>;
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
                                onClick={() => navigate(`/outlets/${id}`)}
                            >
                                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
                            </Button>
                            <h2 className="text-xl md:text-2xl font-bold text-primary-foreground text-center px-12">Edit Outlet</h2>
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
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Outlet</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Nama Outlet" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="address"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Alamat</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Alamat Lengkap" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="coordinates"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Koordinat Lokasi</FormLabel>
                                            <FormControl>
                                                <Input placeholder="-6.xxxx, 108.xxxx" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="flex justify-end gap-3 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => navigate(`/outlets/${id}`)}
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
