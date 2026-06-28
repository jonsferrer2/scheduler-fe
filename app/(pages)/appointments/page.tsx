"use client";
import { useState, useMemo } from "react";
import {
    PageBackground, Sidebar, Topbar, Panel, Modal, PrimaryButton, SecondaryButton,
    InputField, SelectField, TextareaField, Badge, EmptyState, theme,
} from "@/public/shared";

// ── Types ────────────────────────────────────────────────────────────────────
type Status = "confirmed" | "pending" | "cancelled" | "completed";

interface Appointment {
    id: string;
    client: string;
    service: string;
    staff: string;
    date: string;
    time: string;
    durationMin: number;
    status: Status;
    notes: string;
}

const STATUS_COLOR: Record<Status, string> = {
    confirmed: theme.success,
    pending: theme.warning,
    cancelled: theme.danger,
    completed: theme.neutral,
};

const SERVICE_OPTIONS = [
    { value: "Consultation", label: "Consultation" },
    { value: "Follow-up", label: "Follow-up" },
    { value: "Check-up", label: "Check-up" },
    { value: "Therapy", label: "Therapy" },
];
const STAFF_OPTIONS = [
    { value: "Dr. Santos", label: "Dr. Santos" },
    { value: "Dr. Reyes", label: "Dr. Reyes" },
    { value: "Dr. Lim", label: "Dr. Lim" },
];
const STATUS_OPTIONS = [
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
];

const INITIAL: Appointment[] = [
    { id: "1", client: "Maria Cruz", service: "Consultation", staff: "Dr. Santos", date: "2025-06-10", time: "09:00", durationMin: 30, status: "confirmed", notes: "First-time patient." },
    { id: "2", client: "Juan Dela Cruz", service: "Follow-up", staff: "Dr. Reyes", date: "2025-06-10", time: "10:30", durationMin: 45, status: "confirmed", notes: "" },
    { id: "3", client: "Ana Gonzales", service: "Check-up", staff: "Dr. Lim", date: "2025-06-10", time: "13:00", durationMin: 30, status: "pending", notes: "Requested morning slot, rescheduled." },
    { id: "4", client: "Carlos Tan", service: "Consultation", staff: "Dr. Santos", date: "2025-06-09", time: "14:00", durationMin: 30, status: "completed", notes: "" },
    { id: "5", client: "Liza Ramos", service: "Therapy", staff: "Dr. Reyes", date: "2025-06-09", time: "15:00", durationMin: 60, status: "cancelled", notes: "Patient called to cancel." },
    { id: "6", client: "Pedro Aquino", service: "Consultation", staff: "Dr. Santos", date: "2025-06-11", time: "09:30", durationMin: 30, status: "confirmed", notes: "" },
    { id: "7", client: "Sofia Mendoza", service: "Therapy", staff: "Dr. Reyes", date: "2025-06-11", time: "15:00", durationMin: 60, status: "confirmed", notes: "" },
    { id: "8", client: "Mark Villanueva", service: "Check-up", staff: "Dr. Lim", date: "2025-06-12", time: "10:00", durationMin: 30, status: "cancelled", notes: "" },
];

const emptyForm = {
    client: "", service: SERVICE_OPTIONS[0].value, staff: STAFF_OPTIONS[0].value,
    date: "2025-06-10", time: "09:00", durationMin: "30", status: "pending" as Status, notes: "",
};

// ── Conflict detection ───────────────────────────────────────────────────────
function timeToMin(t: string): number {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
}
function findConflict(list: Appointment[], candidate: { date: string; time: string; durationMin: number; staff: string }, excludeId?: string): Appointment | null {
    const start = timeToMin(candidate.time);
    const end = start + candidate.durationMin;
    for (const a of list) {
        if (a.id === excludeId) continue;
        if (a.status === "cancelled") continue;
        if (a.date !== candidate.date || a.staff !== candidate.staff) continue;
        const aStart = timeToMin(a.time);
        const aEnd = aStart + a.durationMin;
        if (start < aEnd && end > aStart) return a;
    }
    return null;
}

export default function AppointmentsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [appts, setAppts] = useState<Appointment[]>(INITIAL);

    // Filters
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [staffFilter, setStaffFilter] = useState<string>("all");

    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [conflictWarning, setConflictWarning] = useState<Appointment | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);

    const filtered = useMemo(() => {
        return appts
            .filter((a) => (statusFilter === "all" ? true : a.status === statusFilter))
            .filter((a) => (staffFilter === "all" ? true : a.staff === staffFilter))
            .filter((a) => {
                if (!search.trim()) return true;
                const q = search.toLowerCase();
                return a.client.toLowerCase().includes(q) || a.service.toLowerCase().includes(q);
            })
            .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    }, [appts, search, statusFilter, staffFilter]);

    const openCreate = () => {
        setEditingId(null);
        setForm(emptyForm);
        setConflictWarning(null);
        setModalOpen(true);
    };

    const openEdit = (a: Appointment) => {
        setEditingId(a.id);
        setForm({ client: a.client, service: a.service, staff: a.staff, date: a.date, time: a.time, durationMin: String(a.durationMin), status: a.status, notes: a.notes });
        setConflictWarning(null);
        setModalOpen(true);
    };

    const checkConflict = (next: typeof form) => {
        const conflict = findConflict(appts, { date: next.date, time: next.time, durationMin: Number(next.durationMin), staff: next.staff }, editingId ?? undefined);
        setConflictWarning(conflict);
        return conflict;
    };

    const handleFormChange = (patch: Partial<typeof form>) => {
        const next = { ...form, ...patch };
        setForm(next);
        checkConflict(next);
    };

    const handleSave = () => {
        if (!form.client.trim()) return;
        const conflict = checkConflict(form);
        if (conflict) return; // block save while conflict exists — user must resolve

        if (editingId) {
            setAppts((prev) => prev.map((a) => (a.id === editingId ? { ...a, ...form, durationMin: Number(form.durationMin) } : a)));
        } else {
            const newAppt: Appointment = { id: `${Date.now()}`, ...form, durationMin: Number(form.durationMin) };
            setAppts((prev) => [...prev, newAppt]);
        }
        setModalOpen(false);
    };

    const handleStatusChange = (id: string, status: Status) => {
        setAppts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        setAppts((prev) => prev.filter((a) => a.id !== deleteTarget.id));
        setDeleteTarget(null);
    };

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: theme.bg, fontFamily: "system-ui, sans-serif" }}>
            <PageBackground />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active="Appointments" />

            <div className="flex-1 min-w-0 relative z-10">
                <Topbar
                    title="Appointments"
                    subtitle={`${filtered.length} of ${appts.length} appointments`}
                    onMenuClick={() => setSidebarOpen(true)}
                    action={<PrimaryButton onClick={openCreate}>+ New Appointment</PrimaryButton>}
                />

                <main className="p-5 lg:p-8 flex flex-col gap-5">
                    {/* Search & filters */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative flex-1 min-w-50">
                            <svg className="absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke={theme.textFaint} strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by client or service..."
                                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none"
                                style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}
                            />
                        </div>
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 rounded-xl text-sm border focus:outline-none" style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}>
                            <option value="all" style={{ backgroundColor: "#0f1729" }}>All statuses</option>
                            {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value} style={{ backgroundColor: "#0f1729" }}>{s.label}</option>)}
                        </select>
                        <select value={staffFilter} onChange={(e) => setStaffFilter(e.target.value)} className="px-4 py-2.5 rounded-xl text-sm border focus:outline-none" style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}>
                            <option value="all" style={{ backgroundColor: "#0f1729" }}>All staff</option>
                            {STAFF_OPTIONS.map((s) => <option key={s.value} value={s.value} style={{ backgroundColor: "#0f1729" }}>{s.label}</option>)}
                        </select>
                    </div>

                    {/* Table */}
                    <Panel noPadding>
                        {filtered.length === 0 ? (
                            <EmptyState icon="📋" title="No appointments found" desc="Try adjusting your search or filters, or create a new appointment." action={<PrimaryButton onClick={openCreate}>+ New Appointment</PrimaryButton>} />
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-200">
                                    <thead>
                                        <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                                            {["Client", "Service", "Staff", "Date & Time", "Status", ""].map((h) => (
                                                <th key={h} className="text-left text-xs font-medium px-5 py-3" style={{ color: theme.textFaint }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filtered.map((a, i) => (
                                            <tr key={a.id} className="transition-colors hover:bg-white/2" style={{ borderBottom: i < filtered.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                                <td className="px-5 py-3.5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: theme.gradient }}>
                                                            {a.client.split(" ").map((n) => n[0]).join("")}
                                                        </div>
                                                        <span className="text-sm font-medium text-white">{a.client}</span>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-3.5 text-sm" style={{ color: theme.textSecondary }}>{a.service}</td>
                                                <td className="px-5 py-3.5 text-sm" style={{ color: theme.textSecondary }}>{a.staff}</td>
                                                <td className="px-5 py-3.5 text-sm" style={{ color: theme.textSecondary }}>{a.date} · {a.time}</td>
                                                <td className="px-5 py-3.5">
                                                    <select
                                                        value={a.status}
                                                        onChange={(e) => handleStatusChange(a.id, e.target.value as Status)}
                                                        className="text-[11px] font-medium rounded-full px-2.5 py-1 border-0 focus:outline-none capitalize cursor-pointer"
                                                        style={{ backgroundColor: `${STATUS_COLOR[a.status]}1f`, color: STATUS_COLOR[a.status] }}
                                                    >
                                                        {STATUS_OPTIONS.map((s) => (
                                                            <option key={s.value} value={s.value} style={{ backgroundColor: "#0f1729", color: "#e2e8f0" }}>{s.label}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td className="px-5 py-3.5">
                                                    <div className="flex items-center gap-2 justify-end">
                                                        <button onClick={() => openEdit(a)} className="p-1.5 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.accentBlue }}>
                                                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                                                        </button>
                                                        <button onClick={() => setDeleteTarget(a)} className="p-1.5 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.danger }}>
                                                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </Panel>
                </main>
            </div>

            {/* ── Create/Edit Modal ── */}
            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingId ? "Edit Appointment" : "New Appointment"}
                footer={
                    <>
                        <SecondaryButton onClick={() => setModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton onClick={handleSave} disabled={!!conflictWarning || !form.client.trim()}>
                            {editingId ? "Save Changes" : "Create Appointment"}
                        </PrimaryButton>
                    </>
                }
            >
                {conflictWarning && (
                    <div className="flex items-start gap-3 rounded-xl px-4 py-3 mb-4" style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)" }}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#f87171" strokeWidth="2" className="shrink-0 mt-0.5"><path d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>
                        <div className="text-xs" style={{ color: "#fca5a5" }}>
                            <strong>Scheduling conflict:</strong> {conflictWarning.staff} already has {conflictWarning.client} booked at {conflictWarning.time} on {conflictWarning.date}. Choose a different time, date, or staff member.
                        </div>
                    </div>
                )}

                <InputField label="Client name" value={form.client} onChange={(v) => handleFormChange({ client: v })} placeholder="e.g. Maria Cruz" required />
                <div className="grid grid-cols-2 gap-4">
                    <InputField label="Date" value={form.date} onChange={(v) => handleFormChange({ date: v })} type="date" required />
                    <InputField label="Time" value={form.time} onChange={(v) => handleFormChange({ time: v })} type="time" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <SelectField label="Service" value={form.service} onChange={(v) => handleFormChange({ service: v })} options={SERVICE_OPTIONS} />
                    <SelectField label="Staff" value={form.staff} onChange={(v) => handleFormChange({ staff: v })} options={STAFF_OPTIONS} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <SelectField label="Duration" value={form.durationMin} onChange={(v) => handleFormChange({ durationMin: v })} options={[{ value: "15", label: "15 min" }, { value: "30", label: "30 min" }, { value: "45", label: "45 min" }, { value: "60", label: "60 min" }]} />
                    <SelectField label="Status" value={form.status} onChange={(v) => handleFormChange({ status: v as Status })} options={STATUS_OPTIONS} />
                </div>
                <TextareaField label="Notes (optional)" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="Any additional context..." />
            </Modal>

            {/* ── Delete Confirmation ── */}
            <Modal
                open={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                title="Delete Appointment"
                maxWidth="max-w-sm"
                footer={
                    <>
                        <SecondaryButton onClick={() => setDeleteTarget(null)}>Cancel</SecondaryButton>
                        <SecondaryButton danger onClick={handleDelete}>Delete</SecondaryButton>
                    </>
                }
            >
                <p className="text-sm" style={{ color: theme.textSecondary }}>
                    Are you sure you want to delete the appointment for <strong className="text-white">{deleteTarget?.client}</strong> on {deleteTarget?.date}? This cannot be undone.
                </p>
            </Modal>
        </div>
    );
}