"use client";
import { useState } from "react";
import {
    PageBackground, Sidebar, Topbar, Panel, Modal, PrimaryButton, SecondaryButton,
    InputField, SelectField, TextareaField, Badge, theme,
} from "@/public/shared";

// ── Types ────────────────────────────────────────────────────────────────────
type CalView = "day" | "week" | "month";

interface CalendarAppointment {
    id: string;
    date: string; // YYYY-MM-DD
    time: string; // "09:00"
    durationMin: number;
    client: string;
    service: string;
    staff: string;
    status: "confirmed" | "pending" | "cancelled";
}

// ── Mock data — June 2025 ────────────────────────────────────────────────────
const INITIAL_APPTS: CalendarAppointment[] = [
    { id: "a1", date: "2025-06-10", time: "09:00", durationMin: 30, client: "Maria Cruz", service: "Consultation", staff: "Dr. Santos", status: "confirmed" },
    { id: "a2", date: "2025-06-10", time: "10:30", durationMin: 45, client: "Juan Dela Cruz", service: "Follow-up", staff: "Dr. Reyes", status: "confirmed" },
    { id: "a3", date: "2025-06-10", time: "13:00", durationMin: 30, client: "Ana Gonzales", service: "Check-up", staff: "Dr. Lim", status: "pending" },
    { id: "a4", date: "2025-06-11", time: "09:30", durationMin: 30, client: "Pedro Aquino", service: "Consultation", staff: "Dr. Santos", status: "confirmed" },
    { id: "a5", date: "2025-06-11", time: "15:00", durationMin: 60, client: "Sofia Mendoza", service: "Therapy", staff: "Dr. Reyes", status: "confirmed" },
    { id: "a6", date: "2025-06-12", time: "10:00", durationMin: 30, client: "Mark Villanueva", service: "Check-up", staff: "Dr. Lim", status: "cancelled" },
    { id: "a7", date: "2025-06-13", time: "11:00", durationMin: 30, client: "Grace Lim", service: "Therapy", staff: "Dr. Reyes", status: "confirmed" },
    { id: "a8", date: "2025-06-09", time: "14:00", durationMin: 30, client: "Carlos Tan", service: "Consultation", staff: "Dr. Santos", status: "confirmed" },
];

const HOURS = ["8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM"];
const STATUS_COLOR: Record<string, string> = { confirmed: theme.success, pending: theme.warning, cancelled: theme.danger };

const STAFF_OPTIONS = [
    { value: "Dr. Santos", label: "Dr. Santos" },
    { value: "Dr. Reyes", label: "Dr. Reyes" },
    { value: "Dr. Lim", label: "Dr. Lim" },
];
const SERVICE_OPTIONS = [
    { value: "Consultation", label: "Consultation" },
    { value: "Follow-up", label: "Follow-up" },
    { value: "Check-up", label: "Check-up" },
    { value: "Therapy", label: "Therapy" },
];

function toDate(d: string): Date {
    const [y, m, day] = d.split("-").map(Number);
    return new Date(y, m - 1, day);
}
function fmtDate(d: Date): string {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function addDays(d: Date, n: number): Date {
    const copy = new Date(d);
    copy.setDate(copy.getDate() + n);
    return copy;
}
function startOfWeek(d: Date): Date {
    const copy = new Date(d);
    const day = copy.getDay();
    const diff = day === 0 ? -6 : 1 - day; // Monday start
    return addDays(copy, diff);
}
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function CalendarPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [view, setView] = useState<CalView>("week");
    const [cursor, setCursor] = useState<Date>(new Date(2025, 5, 10)); // June 10, 2025
    const [appts, setAppts] = useState<CalendarAppointment[]>(INITIAL_APPTS);

    const [modalOpen, setModalOpen] = useState(false);
    const [viewModalAppt, setViewModalAppt] = useState<CalendarAppointment | null>(null);

    // New appointment form state
    const [form, setForm] = useState({
        date: fmtDate(cursor),
        time: "09:00",
        durationMin: "30",
        client: "",
        service: SERVICE_OPTIONS[0].value,
        staff: STAFF_OPTIONS[0].value,
    });

    const openCreateModal = (prefDate?: string, prefTime?: string) => {
        setForm({
            date: prefDate ?? fmtDate(cursor),
            time: prefTime ?? "09:00",
            durationMin: "30",
            client: "",
            service: SERVICE_OPTIONS[0].value,
            staff: STAFF_OPTIONS[0].value,
        });
        setModalOpen(true);
    };

    const handleCreate = () => {
        if (!form.client.trim()) return;
        const newAppt: CalendarAppointment = {
            id: `a${Date.now()}`,
            date: form.date,
            time: form.time,
            durationMin: Number(form.durationMin),
            client: form.client.trim(),
            service: form.service,
            staff: form.staff,
            status: "pending",
        };
        setAppts((prev) => [...prev, newAppt]);
        setModalOpen(false);
    };

    const navigate = (dir: -1 | 1) => {
        if (view === "day") setCursor((c) => addDays(c, dir));
        else if (view === "week") setCursor((c) => addDays(c, dir * 7));
        else setCursor((c) => new Date(c.getFullYear(), c.getMonth() + dir, 1));
    };

    const apptsForDate = (dateStr: string) => appts.filter((a) => a.date === dateStr).sort((a, b) => a.time.localeCompare(b.time));

    // ── Header label ──
    let headerLabel = "";
    if (view === "day") headerLabel = `${MONTH_NAMES[cursor.getMonth()]} ${cursor.getDate()}, ${cursor.getFullYear()}`;
    else if (view === "week") {
        const start = startOfWeek(cursor);
        const end = addDays(start, 6);
        headerLabel = `${MONTH_NAMES[start.getMonth()].slice(0, 3)} ${start.getDate()} – ${MONTH_NAMES[end.getMonth()].slice(0, 3)} ${end.getDate()}, ${end.getFullYear()}`;
    } else headerLabel = `${MONTH_NAMES[cursor.getMonth()]} ${cursor.getFullYear()}`;

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: theme.bg, fontFamily: "system-ui, sans-serif" }}>
            <PageBackground />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active="Calendar" />

            <div className="flex-1 min-w-0 relative z-10">
                <Topbar
                    title="Calendar"
                    subtitle="View and manage appointments across day, week, or month"
                    onMenuClick={() => setSidebarOpen(true)}
                    action={<PrimaryButton onClick={() => openCreateModal()}>+ New Appointment</PrimaryButton>}
                />

                <main className="p-5 lg:p-8 flex flex-col gap-5">
                    {/* Controls bar */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <button onClick={() => navigate(-1)} className="p-2 rounded-lg border transition-colors hover:border-blue-500/40" style={{ borderColor: theme.borderInput, color: theme.textSecondary }}>
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                            </button>
                            <button onClick={() => setCursor(new Date(2025, 5, 10))} className="px-3 py-2 rounded-lg border text-xs font-medium transition-colors hover:border-blue-500/40" style={{ borderColor: theme.borderInput, color: theme.textSecondary }}>
                                Today
                            </button>
                            <button onClick={() => navigate(1)} className="p-2 rounded-lg border transition-colors hover:border-blue-500/40" style={{ borderColor: theme.borderInput, color: theme.textSecondary }}>
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                            </button>
                            <h2 className="text-base font-semibold text-white ml-2">{headerLabel}</h2>
                        </div>

                        <div className="flex rounded-xl p-1" style={{ backgroundColor: theme.bgPanelSolid }}>
                            {(["day", "week", "month"] as CalView[]).map((v) => (
                                <button
                                    key={v}
                                    onClick={() => setView(v)}
                                    className="px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all duration-200"
                                    style={view === v ? { background: theme.gradient, color: "white" } : { color: theme.textMuted }}
                                >
                                    {v}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ── DAY VIEW ── */}
                    {view === "day" && (
                        <Panel noPadding>
                            <div className="flex flex-col">
                                {HOURS.map((h, i) => {
                                    const dateStr = fmtDate(cursor);
                                    const slotAppts = apptsForDate(dateStr).filter((a) => {
                                        const hr = parseInt(a.time.split(":")[0], 10);
                                        const targetHr = i + 8;
                                        return hr === targetHr;
                                    });
                                    return (
                                        <div key={h} className="flex gap-4 px-5 py-3 group" style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                            <span className="text-xs w-16 shrink-0 pt-1" style={{ color: theme.textFaint }}>{h}</span>
                                            <div className="flex-1 flex flex-col gap-2">
                                                {slotAppts.length > 0 ? (
                                                    slotAppts.map((a) => (
                                                        <button
                                                            key={a.id}
                                                            onClick={() => setViewModalAppt(a)}
                                                            className="flex items-center justify-between rounded-lg px-4 py-2.5 text-left transition-all hover:opacity-90"
                                                            style={{ background: "linear-gradient(135deg,#2563eb33,#7c3aed33)", border: "1px solid rgba(99,102,241,0.3)" }}
                                                        >
                                                            <div>
                                                                <div className="text-sm font-medium text-white">{a.client}</div>
                                                                <div className="text-xs" style={{ color: theme.textMuted }}>{a.service} · {a.staff} · {a.time}</div>
                                                            </div>
                                                            <Badge label={a.status} color={STATUS_COLOR[a.status]} />
                                                        </button>
                                                    ))
                                                ) : (
                                                    <button
                                                        onClick={() => openCreateModal(dateStr, `${String(i + 8).padStart(2, "0")}:00`)}
                                                        className="rounded-lg px-4 py-2.5 text-left text-xs border border-dashed opacity-0 group-hover:opacity-100 transition-opacity"
                                                        style={{ borderColor: "rgba(255,255,255,0.1)", color: theme.textGhost }}
                                                    >
                                                        + Add appointment
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Panel>
                    )}

                    {/* ── WEEK VIEW ── */}
                    {view === "week" && (
                        <Panel noPadding className="overflow-x-auto">
                            <div className="grid grid-cols-7 min-w-175">
                                {Array.from({ length: 7 }).map((_, i) => {
                                    const day = addDays(startOfWeek(cursor), i);
                                    const dateStr = fmtDate(day);
                                    const dayAppts = apptsForDate(dateStr);
                                    const isToday = dateStr === "2025-06-10";
                                    return (
                                        <div key={i} className="flex flex-col" style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                            <div className="px-3 py-3 text-center border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                                                <div className="text-[10px]" style={{ color: theme.textFaint }}>{DOW[i].toUpperCase()}</div>
                                                <div
                                                    className="text-sm font-semibold mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-full"
                                                    style={isToday ? { background: theme.gradient, color: "white" } : { color: "white" }}
                                                >
                                                    {day.getDate()}
                                                </div>
                                            </div>
                                            <div className="flex-1 flex flex-col gap-1.5 p-2 min-h-70">
                                                {dayAppts.map((a) => (
                                                    <button
                                                        key={a.id}
                                                        onClick={() => setViewModalAppt(a)}
                                                        className="rounded-lg px-2 py-1.5 text-left transition-all hover:opacity-90"
                                                        style={{ backgroundColor: `${STATUS_COLOR[a.status]}1f`, borderLeft: `2px solid ${STATUS_COLOR[a.status]}` }}
                                                    >
                                                        <div className="text-[10px] font-medium" style={{ color: STATUS_COLOR[a.status] }}>{a.time}</div>
                                                        <div className="text-[11px] text-white truncate">{a.client}</div>
                                                    </button>
                                                ))}
                                                <button
                                                    onClick={() => openCreateModal(dateStr)}
                                                    className="rounded-lg px-2 py-1.5 text-[11px] border border-dashed transition-colors hover:border-blue-500/30 mt-auto"
                                                    style={{ borderColor: "rgba(255,255,255,0.08)", color: theme.textGhost }}
                                                >
                                                    + Add
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Panel>
                    )}

                    {/* ── MONTH VIEW ── */}
                    {view === "month" && (
                        <Panel noPadding>
                            <div className="grid grid-cols-7">
                                {DOW.map((d) => (
                                    <div key={d} className="text-center py-3 text-[11px] font-medium" style={{ color: theme.textFaint, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                                        {d}
                                    </div>
                                ))}
                                {(() => {
                                    const firstOfMonth = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
                                    const gridStart = startOfWeek(firstOfMonth);
                                    return Array.from({ length: 42 }).map((_, i) => {
                                        const day = addDays(gridStart, i);
                                        const dateStr = fmtDate(day);
                                        const inMonth = day.getMonth() === cursor.getMonth();
                                        const dayAppts = apptsForDate(dateStr);
                                        const isToday = dateStr === "2025-06-10";
                                        return (
                                            <button
                                                key={i}
                                                onClick={() => openCreateModal(dateStr)}
                                                className="aspect-square sm:aspect-auto sm:h-24 p-2 flex flex-col items-start gap-1 text-left transition-colors hover:bg-white/2"
                                                style={{
                                                    borderRight: (i + 1) % 7 !== 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
                                                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                                                    opacity: inMonth ? 1 : 0.35,
                                                }}
                                            >
                                                <span
                                                    className="text-xs w-6 h-6 flex items-center justify-center rounded-full"
                                                    style={isToday ? { background: theme.gradient, color: "white", fontWeight: 700 } : { color: "white" }}
                                                >
                                                    {day.getDate()}
                                                </span>
                                                <div className="flex flex-col gap-0.5 w-full">
                                                    {dayAppts.slice(0, 2).map((a) => (
                                                        <div key={a.id} className="text-[9px] px-1.5 py-0.5 rounded truncate w-full" style={{ backgroundColor: `${STATUS_COLOR[a.status]}1f`, color: STATUS_COLOR[a.status] }}>
                                                            {a.time} {a.client}
                                                        </div>
                                                    ))}
                                                    {dayAppts.length > 2 && (
                                                        <span className="text-[9px]" style={{ color: theme.textFaint }}>+{dayAppts.length - 2} more</span>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    });
                                })()}
                            </div>
                        </Panel>
                    )}
                </main>
            </div>

            {/* ── Create Appointment Modal ── */}
            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title="New Appointment"
                footer={
                    <>
                        <SecondaryButton onClick={() => setModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton onClick={handleCreate}>Create Appointment</PrimaryButton>
                    </>
                }
            >
                <InputField label="Client name" value={form.client} onChange={(v) => setForm({ ...form, client: v })} placeholder="e.g. Maria Cruz" required />
                <div className="grid grid-cols-2 gap-4">
                    <InputField label="Date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} type="date" required />
                    <InputField label="Time" value={form.time} onChange={(v) => setForm({ ...form, time: v })} type="time" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <SelectField label="Service" value={form.service} onChange={(v) => setForm({ ...form, service: v })} options={SERVICE_OPTIONS} />
                    <SelectField label="Staff" value={form.staff} onChange={(v) => setForm({ ...form, staff: v })} options={STAFF_OPTIONS} />
                </div>
                <SelectField
                    label="Duration"
                    value={form.durationMin}
                    onChange={(v) => setForm({ ...form, durationMin: v })}
                    options={[{ value: "15", label: "15 minutes" }, { value: "30", label: "30 minutes" }, { value: "45", label: "45 minutes" }, { value: "60", label: "60 minutes" }]}
                />
            </Modal>

            {/* ── View Appointment Modal ── */}
            <Modal open={!!viewModalAppt} onClose={() => setViewModalAppt(null)} title="Appointment Details" footer={<SecondaryButton onClick={() => setViewModalAppt(null)}>Close</SecondaryButton>}>
                {viewModalAppt && (
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold text-white">{viewModalAppt.client}</span>
                            <Badge label={viewModalAppt.status} color={STATUS_COLOR[viewModalAppt.status]} />
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div><span style={{ color: theme.textFaint }}>Date</span><div className="text-white">{viewModalAppt.date}</div></div>
                            <div><span style={{ color: theme.textFaint }}>Time</span><div className="text-white">{viewModalAppt.time} ({viewModalAppt.durationMin} min)</div></div>
                            <div><span style={{ color: theme.textFaint }}>Service</span><div className="text-white">{viewModalAppt.service}</div></div>
                            <div><span style={{ color: theme.textFaint }}>Staff</span><div className="text-white">{viewModalAppt.staff}</div></div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}