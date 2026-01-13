
export interface Outlet {
    id: number;
    name: string;
    address: string;
    coordinates: string;
}

export interface Employee {
    id: number;
    name: string;
    role: string;
    outletId: number;
    username?: string;
    password?: string;
}

export interface Shift {
    id: number;
    name: string;
    startTime: string;
    endTime: string;
    outletId: number;
}

export interface Absensi {
    id: number;
    employeeName: string;
    outlet: string;
    checkIn: string;
    checkOut: string;
    statusAbsen: "tepat_waktu" | "terlambat";
    statusLokasi: "sesuai" | "tidak_sesuai";
    catatan: string;
    date: string;
}

// Generate 40 Outlets
export const outlets: Outlet[] = Array.from({ length: 40 }, (_, i) => ({
    id: i + 1,
    name: `Outlet ${i + 1} - ${["Astanajapura", "Arumsari", "Warujaya", "Drajat", "Bode", "Weru", "Plered", "Sumber", "Lemahwungkuk", "Harjamukti"][i % 10]}`,
    address: `Jl. Raya No. ${i + 1}, Cirebon`,
    coordinates: `-6.${Math.floor(Math.random() * 100000)}, 108.${Math.floor(Math.random() * 100000)}`
}));

// Generate 5 Employees per Outlet (Total 200)
const firstNames = ["Budi", "Sari", "Rina", "Joko", "Dewi", "Agus", "Siti", "Eko", "Yani", "Rudi", "Nina", "Dedi", "Wati", "Iwan", "Lina"];
const lastNames = ["Santoso", "Purnomo", "Wijaya", "Saputra", "Hidayat", "Kusuma", "Lestari", "Pratama", "Nugroho", "Wibowo"];

export const employees: Employee[] = outlets.flatMap(outlet =>
    Array.from({ length: 5 }, (_, i) => {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        return {
            id: (outlet.id - 1) * 5 + i + 1,
            name: `${firstName} ${lastName}`,
            role: i === 0 ? "Supervisor" : "Staff",
            outletId: outlet.id,
            username: `${firstName.toLowerCase()}${i + 1}`,
            password: "password123"
        };
    })
);

// Generate 4 Shifts per Outlet
export const shifts: Shift[] = outlets.flatMap(outlet => [
    { id: (outlet.id - 1) * 4 + 1, name: "Pagi", startTime: "07:00", endTime: "15:00", outletId: outlet.id },
    { id: (outlet.id - 1) * 4 + 2, name: "Siang", startTime: "15:00", endTime: "23:00", outletId: outlet.id },
    { id: (outlet.id - 1) * 4 + 3, name: "Malam", startTime: "23:00", endTime: "07:00", outletId: outlet.id },
    { id: (outlet.id - 1) * 4 + 4, name: "Lembur", startTime: "08:00", endTime: "20:00", outletId: outlet.id },
]);

// Generate 20 Absensi Records
export const absensiData: Absensi[] = Array.from({ length: 20 }, (_, i) => {
    const employee = employees[Math.floor(Math.random() * employees.length)];
    const outlet = outlets.find(o => o.id === employee.outletId)!;
    const isLate = Math.random() > 0.7;
    const isWrongLoc = Math.random() > 0.8;

    return {
        id: i + 1,
        employeeName: employee.name,
        outlet: outlet.name,
        checkIn: isLate ? "08:15" : "07:55",
        checkOut: "16:00",
        statusAbsen: isLate ? "terlambat" : "tepat_waktu",
        statusLokasi: isWrongLoc ? "tidak_sesuai" : "sesuai",
        catatan: isLate ? "Terlambat karena macet" : "-",
        date: new Date().toISOString()
    };
});

// Helper to get full details for an outlet
export const getOutletDetails = (id: number) => {
    const outlet = outlets.find(o => o.id === id);
    if (!outlet) return null;

    return {
        ...outlet,
        employees: employees.filter(e => e.outletId === id),
        shifts: shifts.filter(s => s.outletId === id)
    };
};
