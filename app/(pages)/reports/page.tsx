"use client";
import { useState, useMemo } from "react";
import { PageBackground, Sidebar, Topbar, Panel, PrimaryButton, SecondaryButton, theme } from "@/public/shared";

// ── Types ────────────────────────────────────────────────────────────────────
type DateRange = "7d" | "30d" | "90d" | "all";

interface AppointmentRow {
    date: string;
    client: string;
    service: string;
    staff: string;
    status: "confirmed" | "pending" | "cancelled" | "completed";
}

interface CustomerSummaryRow {
    name: string;
    totalAppointments: number;
    completed: number;
    cancelled: number;
    lastVisit: string;
}

// ── Mock data ────────────────────────────────────────────────────────────────
const APPOINTMENTS: AppointmentRow[] = [
    { date: "2025-06-10", client: "Maria Cruz", service: "Consultation", staff: "Dr. Santos", status: "confirmed" },
    { date: "2025-06-10", client: "Juan Dela Cruz", service: "Follow-up", staff: "Dr. Reyes", status: "confirmed" },
    { date: "2025-06-10", client: "Ana Gonzales", service: "Check-up", staff: "Dr. Lim", status: "pending" },
    { date: "2025-06-09", client: "Carlos Tan", service: "Consultation", staff: "Dr. Santos", status: "completed" },
    { date: "2025-06-09", client: "Liza Ramos", service: "Therapy", staff: "Dr. Reyes", status: "cancelled" },
    { date: "2025-06-05", client: "Maria Cruz", service: "Follow-up", staff: "Dr. Santos", status: "completed" },
    { date: "2025-06-02", client: "Pedro Aquino", service: "Consultation", staff: "Dr. Santos", status: "completed" },
    { date: "2025-05-28", client: "Sofia Mendoza", service: "Therapy", staff: "Dr. Reyes", status: "completed" },
    { date: "2025-05-26", client: "Liza Ramos", service: "Therapy", staff: "Dr. Reyes", status: "completed" },
    { date: "2025-05-21", client: "Mark Villanueva", service: "Check-up", staff: "Dr. Lim", status: "cancelled" },
    { date: "2025-05-12", client: "Maria Cruz", service: "Consultation", staff: "Dr. Santos", status: "completed" },
    { date: "2025-04-30", client: "Carlos Tan", service: "Consultation", staff: "Dr. Santos", status: "completed" },
];

const CUSTOMER_SUMMARY: CustomerSummaryRow[] = [
    { name: "Maria Cruz", totalAppointments: 4, completed: 3, cancelled: 0, lastVisit: "2025-06-10" },
    { name: "Liza Ramos", totalAppointments: 3, completed: 2, cancelled: 1, lastVisit: "2025-06-09" },
    { name: "Carlos Tan", totalAppointments: 2, completed: 2, cancelled: 0, lastVisit: "2025-06-09" },
    { name: "Juan Dela Cruz", totalAppointments: 2, completed: 1, cancelled: 0, lastVisit: "2025-06-10" },
    { name: "Pedro Aquino", totalAppointments: 1, completed: 1, cancelled: 0, lastVisit: "2025-06-02" },
    { name: "Sofia Mendoza", totalAppointments: 1, completed: 1, cancelled: 0, lastVisit: "2025-05-28" },
    { name: "Ana Gonzales", totalAppointments: 1, completed: 0, cancelled: 0, lastVisit: "2025-06-10" },
    { name: "Mark Villanueva", totalAppointments: 1, completed: 0, cancelled: 1, lastVisit: "2025-05-21" },
];

const STATUS_COLOR: Record<string, string> = {
    confirmed: theme.success, pending: theme.warning, cancelled: theme.danger, completed: theme.neutral,
};

const RANGE_DAYS: Record<DateRange, number> = { "7d": 7, "30d": 30, "90d": 90, all: 99999 };

function daysAgo(dateStr: string): number {
    const ref = new Date("2025-06-10");
    const d = new Date(dateStr);
    return Math.floor((ref.getTime() - d.getTime()) / 86400000);
}

// ── CSV export helper ────────────────────────────────────────────────────────
function toCSV(rows: Record<string, string | number>[]): string {
    if (rows.length === 0) return "";
    const headers = Object.keys(rows[0]);
    const lines = [headers.join(",")];
    for (const row of rows) {
        lines.push(headers.map((h) => `"${String(row[h]).replace(/"/g, '""')}"`).join(","));
    }
    return lines.join("\n");
}

function downloadCSV(filename: string, csv: string) {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export default function ReportsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [range, setRange] = useState<DateRange>("30d");

    const filteredAppts = useMemo(() => APPOINTMENTS.filter((a) => daysAgo(a.date) <= RANGE_DAYS[range]), [range]);

    const summary = useMemo(() => {
        const total = filteredAppts.length;
        const byStatus = { confirmed: 0, pending: 0, cancelled: 0, completed: 0 };
        const byService: Record<string, number> = {};
        const byStaff: Record<string, number> = {};
        for (const a of filteredAppts) {
            byStatus[a.status]++;
            byService[a.service] = (byService[a.service] ?? 0) + 1;
            byStaff[a.staff] = (byStaff[a.staff] ?? 0) + 1;
        }
        const completionRate = total > 0 ? Math.round(((byStatus.completed + byStatus.confirmed) / total) * 100) : 0;
        return { total, byStatus, byService, byStaff, completionRate };
    }, [filteredAppts]);

    const exportAppointments = () => {
        const rows = filteredAppts.map((a) => ({ Date: a.date, Client: a.client, Service: a.service, Staff: a.staff, Status: a.status }));
        downloadCSV(`appointment-summary-${range}.csv`, toCSV(rows));
    };

    const exportCustomers = () => {
        const rows = CUSTOMER_SUMMARY.map((c) => ({
            Name: c.name, "Total Appointments": c.totalAppointments, Completed: c.completed, Cancelled: c.cancelled, "Last Visit": c.lastVisit,
        }));
        downloadCSV("customer-summary.csv", toCSV(rows));
    };

    const maxServiceCount = Math.max(...Object.values(summary.byService), 1);

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: theme.bg, fontFamily: "system-ui, sans-serif" }}>
            <PageBackground />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active="Reports" />

            <div className="flex-1 min-w-0 relative z-10">
                <Topbar
                    title="Reports"
                    subtitle="Appointment and customer insights"
                    onMenuClick={() => setSidebarOpen(true)}
                    action={
                        <div className="flex rounded-xl p-1" style={{ backgroundColor: theme.bgPanelSolid }}>
                            {(["7d", "30d", "90d", "all"] as DateRange[]).map((r) => (
                                <button
                                    key={r}
                                    onClick={() => setRange(r)}
                                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                                    style={range === r ? { background: theme.gradient, color: "white" } : { color: theme.textMuted }}
                                >
                                    {r === "all" ? "All time" : r.replace("d", " days")}
                                </button>
                            ))}
                        </div>
                    }
                />

                <main className="p-5 lg:p-8 flex flex-col gap-6">

                    {/* ── Appointment Summary ── */}
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-semibold text-white">Appointment Summary</h2>
                        <SecondaryButton onClick={exportAppointments}>
                            <span className="flex items-center gap-2">
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                                Export CSV
                            </span>
                        </SecondaryButton>
                    </div>

                    {/* Stat cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: "Total Appointments", value: summary.total, color: theme.accentBlue },
                            { label: "Completed", value: summary.byStatus.completed, color: theme.success },
                            { label: "Cancelled", value: summary.byStatus.cancelled, color: theme.danger },
                            { label: "Completion Rate", value: `${summary.completionRate}%`, color: theme.accentBlueLight },
                        ].map((s) => (
                            <div key={s.label} className="rounded-2xl border p-4" style={{ backgroundColor: theme.bgPanel, borderColor: theme.border }}>
                                <div className="text-xs mb-2" style={{ color: theme.textMuted }}>{s.label}</div>
                                <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: "'Georgia', serif" }}>{s.value}</div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Status breakdown */}
                        <Panel title="By Status">
                            <div className="flex flex-col gap-3">
                                {Object.entries(summary.byStatus).map(([status, count]) => (
                                    <div key={status} className="flex items-center gap-3">
                                        <span className="text-xs w-20 capitalize shrink-0" style={{ color: theme.textSecondary }}>{status}</span>
                                        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                                            <div className="h-full rounded-full" style={{ width: `${summary.total > 0 ? (count / summary.total) * 100 : 0}%`, backgroundColor: STATUS_COLOR[status] }} />
                                        </div>
                                        <span className="text-xs font-semibold text-white w-6 text-right">{count}</span>
                                    </div>
                                ))}
                            </div>
                        </Panel>

                        {/* Service breakdown */}
                        <Panel title="By Service">
                            <div className="flex flex-col gap-3">
                                {Object.entries(summary.byService).map(([service, count]) => (
                                    <div key={service} className="flex items-center gap-3">
                                        <span className="text-xs w-24 shrink-0 truncate" style={{ color: theme.textSecondary }}>{service}</span>
                                        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                                            <div className="h-full rounded-full" style={{ width: `${(count / maxServiceCount) * 100}%`, background: theme.gradient }} />
                                        </div>
                                        <span className="text-xs font-semibold text-white w-6 text-right">{count}</span>
                                    </div>
                                ))}
                            </div>
                        </Panel>
                    </div>

                    {/* ── Customer Summary ── */}
                    <div className="flex items-center justify-between mt-2">
                        <h2 className="text-base font-semibold text-white">Customer Summary</h2>
                        <SecondaryButton onClick={exportCustomers}>
                            <span className="flex items-center gap-2">
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                                Export CSV
                            </span>
                        </SecondaryButton>
                    </div>

                    <Panel noPadding>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-150">
                                <thead>
                                    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                                        {["Customer", "Total", "Completed", "Cancelled", "Last Visit"].map((h) => (
                                            <th key={h} className="text-left text-xs font-medium px-5 py-3" style={{ color: theme.textFaint }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {CUSTOMER_SUMMARY.map((c, i) => (
                                        <tr key={c.name} style={{ borderBottom: i < CUSTOMER_SUMMARY.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                            <td className="px-5 py-3 text-sm font-medium text-white">{c.name}</td>
                                            <td className="px-5 py-3 text-sm" style={{ color: theme.textSecondary }}>{c.totalAppointments}</td>
                                            <td className="px-5 py-3 text-sm" style={{ color: theme.success }}>{c.completed}</td>
                                            <td className="px-5 py-3 text-sm" style={{ color: c.cancelled > 0 ? theme.danger : theme.textFaint }}>{c.cancelled}</td>
                                            <td className="px-5 py-3 text-sm" style={{ color: theme.textSecondary }}>{c.lastVisit}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Panel>
                </main>
            </div>
        </div>
    );
}