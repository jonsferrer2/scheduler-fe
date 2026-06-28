"use client";
import { CalendarLogo, Sidebar } from "@/public/shared";
import { useState, type ReactNode } from "react";

// ── Types ───────────────────────────────────────────────────────────────────────
type AppointmentStatus = "confirmed" | "pending" | "cancelled";
type BookingChannel = "Web" | "Phone" | "Admin";
type CalendarView = "day" | "week";

interface LogoProps {
    width?: number;
    height?: number;
}

interface TodayAppointment {
    time: string;
    client: string;
    staff: string;
    service: string;
    status: AppointmentStatus;
}

interface UpcomingAppointment {
    date: string;
    time: string;
    client: string;
    service: string;
}

interface RecentBooking {
    client: string;
    service: string;
    booked: string;
    channel: BookingChannel;
}

interface StatusSummaryItem {
    label: string;
    value: number;
    color: string;
    pct: number;
}

interface StatusBadgeProps {
    status: AppointmentStatus;
}

interface PanelProps {
    title: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

interface NavItem {
    icon: string;
    label: string;
    active?: boolean;
}

// ── Mock data ───────────────────────────────────────────────────────────────────
const TODAY: TodayAppointment[] = [
    { time: "09:00", client: "Maria Cruz", staff: "Dr. Santos", service: "Consultation", status: "confirmed" },
    { time: "10:30", client: "Juan Dela Cruz", staff: "Dr. Reyes", service: "Follow-up", status: "confirmed" },
    { time: "11:00", client: "Ana Gonzales", staff: "Dr. Lim", service: "Check-up", status: "pending" },
    { time: "13:30", client: "Carlos Tan", staff: "Dr. Santos", service: "Consultation", status: "confirmed" },
    { time: "15:00", client: "Liza Ramos", staff: "Dr. Reyes", service: "Therapy", status: "cancelled" },
];

const UPCOMING: UpcomingAppointment[] = [
    { date: "Tomorrow", time: "09:30", client: "Pedro Aquino", service: "Consultation" },
    { date: "Tomorrow", time: "14:00", client: "Sofia Mendoza", service: "Follow-up" },
    { date: "Jun 12", time: "10:00", client: "Mark Villanueva", service: "Check-up" },
    { date: "Jun 12", time: "16:30", client: "Grace Lim", service: "Therapy" },
];

const RECENT_BOOKINGS: RecentBooking[] = [
    { client: "Patricia Cruz", service: "Consultation", booked: "12 min ago", channel: "Web" },
    { client: "Jose Ramirez", service: "Follow-up", booked: "48 min ago", channel: "Phone" },
    { client: "Elena Garcia", service: "Therapy", booked: "2 hr ago", channel: "Web" },
    { client: "Ramon Santos", service: "Check-up", booked: "3 hr ago", channel: "Admin" },
];

const STATUS_SUMMARY: StatusSummaryItem[] = [
    { label: "Confirmed", value: 186, color: "#22c55e", pct: 75 },
    { label: "Pending", value: 38, color: "#f59e0b", pct: 15 },
    { label: "Cancelled", value: 18, color: "#ef4444", pct: 7 },
    { label: "No-show", value: 6, color: "#64748b", pct: 3 },
];

const WEEK_DAYS: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEK_DATA: number[] = [4, 7, 5, 8, 6, 2, 1]; // appointment counts per day, max 8

// ── Status badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }: StatusBadgeProps) {
    const map: Record<AppointmentStatus, { bg: string; text: string; dot: string }> = {
        confirmed: { bg: "rgba(34,197,94,0.12)", text: "#4ade80", dot: "#22c55e" },
        pending: { bg: "rgba(245,158,11,0.12)", text: "#fbbf24", dot: "#f59e0b" },
        cancelled: { bg: "rgba(239,68,68,0.12)", text: "#f87171", dot: "#ef4444" },
    };
    const c = map[status] ?? map.pending;
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium capitalize"
            style={{ backgroundColor: c.bg, color: c.text }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.dot }} />
            {status}
        </span>
    );
}

// ── Panel wrapper ─────────────────────────────────────────────────────────────
function Panel({ title, action, children, className = "" }: PanelProps) {
    return (
        <div className={`rounded-2xl border ${className}`}
            style={{ backgroundColor: "rgba(15,23,42,0.7)", borderColor: "rgba(255,255,255,0.07)", backdropFilter: "blur(16px)" }}>
            <div className="flex items-center justify-between px-5 pt-5 pb-4">
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                {action}
            </div>
            {children}
        </div>
    );
}

// ── Mini bar chart for week view ─────────────────────────────────────────────
function WeekBars() {
    const max = Math.max(...WEEK_DATA);
    return (
        <div className="flex items-end justify-between gap-2 h-28 px-1">
            {WEEK_DATA.map((v, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-full rounded-t-md transition-all duration-500 relative group cursor-pointer"
                        style={{
                            height: `${(v / max) * 80}px`,
                            background: i === 3 ? "linear-gradient(180deg,#60a5fa,#7c3aed)" : "rgba(99,102,241,0.25)",
                            minHeight: "6px",
                        }}>
                        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">{v}</span>
                    </div>
                    <span className="text-[10px]" style={{ color: i === 3 ? "#93c5fd" : "#475569" }}>{WEEK_DAYS[i]}</span>
                </div>
            ))}
        </div>
    );
}

// ── Day view (hourly slots) ───────────────────────────────────────────────────
function DayView() {
    const hours: string[] = ["8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM"];
    const booked: Record<string, string> = {
        "9 AM": "Maria Cruz",
        "10 AM": "Juan Dela Cruz",
        "11 AM": "Ana Gonzales",
        "1 PM": "Carlos Tan",
        "3 PM": "Liza Ramos",
    };
    return (
        <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto pr-1">
            {hours.map((h) => (
                <div key={h} className="flex items-center gap-3 group">
                    <span className="text-[11px] w-12 shrink-0" style={{ color: "#475569" }}>{h}</span>
                    {booked[h] ? (
                        <div className="flex-1 rounded-lg px-3 py-2 text-xs font-medium text-white truncate"
                            style={{ background: "linear-gradient(135deg,#2563eb33,#7c3aed33)", border: "1px solid rgba(99,102,241,0.3)" }}>
                            {booked[h]}
                        </div>
                    ) : (
                        <div className="flex-1 rounded-lg px-3 py-2 text-xs border border-dashed transition-colors group-hover:border-blue-500/30"
                            style={{ borderColor: "rgba(255,255,255,0.06)", color: "#334155" }}>
                            Open
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

// ── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
    const [calView, setCalView] = useState<CalendarView>("day");

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: "#070b14", fontFamily: "system-ui, sans-serif" }}>

            {/* Background texture */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="dgrid" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#dgrid)" />
                </svg>
                <div className="absolute top-0 right-0 w-150 h-100 rounded-full opacity-10"
                    style={{ background: "radial-gradient(ellipse,#7c3aed 0%,transparent 70%)", filter: "blur(80px)" }} />
            </div>

            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active="Dashboard" />

            {/* Main content */}
            <div className="flex-1 min-w-0 relative z-10">

                {/* Topbar */}
                <header className="flex items-center justify-between px-5 lg:px-8 py-5 border-b sticky top-0 z-30"
                    style={{ borderColor: "rgba(255,255,255,0.06)", backgroundColor: "rgba(7,11,20,0.85)", backdropFilter: "blur(16px)" }}>
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden text-white" onClick={() => setSidebarOpen(true)}>
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            </svg>
                        </button>
                        <div>
                            <h1 className="text-lg font-bold text-white" style={{ fontFamily: "'Georgia', serif" }}>Dashboard</h1>
                            <p className="text-xs hidden sm:block" style={{ color: "#475569" }}>Tuesday, June 10, 2025</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="hidden sm:flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-xs" style={{ color: "#64748b" }}>Live</span>
                        </div>
                        <button className="relative p-2 rounded-lg transition-colors hover:bg-white/5">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#94a3b8" strokeWidth="2">
                                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
                        </button>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}>AS</div>
                    </div>
                </header>

                <main className="p-5 lg:p-8 flex flex-col gap-6">

                    {/* ── Quick Actions ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button className="group rounded-2xl border p-5 flex items-center gap-4 text-left transition-all duration-200 hover:border-blue-500/40 hover:-translate-y-0.5"
                            style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)", borderColor: "transparent" }}>
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                                style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M12 5v14M5 12h14" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-white">New Appointment</div>
                                <div className="text-xs text-white/70">Schedule a booking in seconds</div>
                            </div>
                        </button>

                        <button className="group rounded-2xl border p-5 flex items-center gap-4 text-left transition-all duration-200 hover:border-blue-500/40 hover:-translate-y-0.5"
                            style={{ backgroundColor: "rgba(15,23,42,0.7)", borderColor: "rgba(255,255,255,0.08)" }}>
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                                style={{ background: "linear-gradient(135deg,#2563eb22,#7c3aed22)", border: "1px solid rgba(99,102,241,0.3)" }}>
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#93c5fd" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-white">Manage Customers</div>
                                <div className="text-xs" style={{ color: "#64748b" }}>View and edit client records</div>
                            </div>
                        </button>
                    </div>

                    {/* ── Status summary strip ── */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {STATUS_SUMMARY.map((s) => (
                            <div key={s.label} className="rounded-2xl border p-4"
                                style={{ backgroundColor: "rgba(15,23,42,0.7)", borderColor: "rgba(255,255,255,0.07)" }}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs" style={{ color: "#64748b" }}>{s.label}</span>
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                                </div>
                                <div className="text-2xl font-bold text-white">{s.value}</div>
                                <div className="w-full h-1.5 rounded-full mt-3 overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                                    <div className="h-full rounded-full" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Main grid ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Today's Appointments — spans 2 cols */}
                        <Panel
                            title="Today's Appointments"
                            action={<span className="text-xs px-2.5 py-1 rounded-full" style={{ backgroundColor: "rgba(99,102,241,0.15)", color: "#93c5fd" }}>{TODAY.length} total</span>}
                            className="lg:col-span-2"
                        >
                            <div className="flex flex-col">
                                {TODAY.map((a, i) => (
                                    <div key={i} className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-white/2"
                                        style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                        <span className="text-xs font-medium w-14 shrink-0" style={{ color: "#93c5fd" }}>{a.time}</span>
                                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                                            style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}>
                                            {a.client.split(" ").map((n) => n[0]).join("")}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium text-white truncate">{a.client}</div>
                                            <div className="text-xs truncate" style={{ color: "#475569" }}>{a.service} · {a.staff}</div>
                                        </div>
                                        <StatusBadge status={a.status} />
                                    </div>
                                ))}
                            </div>
                            <div className="px-5 py-3">
                                <button className="text-xs font-medium" style={{ color: "#60a5fa" }}>View full schedule →</button>
                            </div>
                        </Panel>

                        {/* Appointment Status Summary (donut-ish) */}
                        <Panel title="Status Breakdown">
                            <div className="px-5 pb-5 flex flex-col gap-3">
                                {/* Stacked bar */}
                                <div className="w-full h-3 rounded-full overflow-hidden flex" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                                    {STATUS_SUMMARY.map((s) => (
                                        <div key={s.label} style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
                                    ))}
                                </div>
                                <div className="flex flex-col gap-2.5 mt-1">
                                    {STATUS_SUMMARY.map((s) => (
                                        <div key={s.label} className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                                                <span style={{ color: "#94a3b8" }}>{s.label}</span>
                                            </div>
                                            <span className="font-semibold text-white">{s.value}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="rounded-xl px-3 py-2.5 mt-1 text-center" style={{ backgroundColor: "rgba(34,197,94,0.08)" }}>
                                    <span className="text-xs" style={{ color: "#4ade80" }}>↑ 12% attendance vs last week</span>
                                </div>
                            </div>
                        </Panel>

                        {/* Upcoming Appointments */}
                        <Panel
                            title="Upcoming Appointments"
                            action={<button className="text-xs" style={{ color: "#60a5fa" }}>See all</button>}
                        >
                            <div className="flex flex-col">
                                {UPCOMING.map((a, i) => (
                                    <div key={i} className="flex items-center gap-3 px-5 py-3"
                                        style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                        <div className="flex flex-col items-center justify-center w-11 h-11 rounded-lg shrink-0"
                                            style={{ backgroundColor: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)" }}>
                                            <span className="text-[9px] font-medium" style={{ color: "#93c5fd" }}>{a.date === "Tomorrow" ? "TMR" : a.date.split(" ")[0].toUpperCase()}</span>
                                            <span className="text-xs font-bold text-white">{a.date === "Tomorrow" ? "—" : a.date.split(" ")[1]}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium text-white truncate">{a.client}</div>
                                            <div className="text-xs" style={{ color: "#475569" }}>{a.time} · {a.service}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Panel>

                        {/* Recent Bookings */}
                        <Panel
                            title="Recent Bookings"
                            action={<button className="text-xs" style={{ color: "#60a5fa" }}>See all</button>}
                            className="lg:col-span-2"
                        >
                            <div className="flex flex-col">
                                {RECENT_BOOKINGS.map((b, i) => (
                                    <div key={i} className="flex items-center gap-3 px-5 py-3"
                                        style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                        <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#7c3aed" }} />
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium text-white truncate">{b.client}</div>
                                            <div className="text-xs" style={{ color: "#475569" }}>{b.service} · via {b.channel}</div>
                                        </div>
                                        <span className="text-xs shrink-0" style={{ color: "#334155" }}>{b.booked}</span>
                                    </div>
                                ))}
                            </div>
                        </Panel>

                        {/* Calendar — Day/Week toggle, spans full width on lg */}
                        <Panel
                            title="Calendar"
                            action={
                                <div className="flex rounded-lg p-0.5" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
                                    {(["day", "week"] as CalendarView[]).map((v) => (
                                        <button key={v} onClick={() => setCalView(v)}
                                            className="px-3 py-1 rounded-md text-xs font-medium capitalize transition-all duration-200"
                                            style={calView === v
                                                ? { background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "white" }
                                                : { color: "#64748b" }}>
                                            {v}
                                        </button>
                                    ))}
                                </div>
                            }
                            className="lg:col-span-3"
                        >
                            <div className="px-5 pb-5">
                                {calView === "day" ? <DayView /> : <WeekBars />}
                            </div>
                        </Panel>

                    </div>
                </main>
            </div>
        </div>
    );
}