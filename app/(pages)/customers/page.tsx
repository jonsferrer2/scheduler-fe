"use client";
import { useState, useMemo } from "react";
import {
    PageBackground, Sidebar, Topbar, Panel, Modal, PrimaryButton, SecondaryButton,
    InputField, TextareaField, Badge, EmptyState, theme,
} from "@/public/shared";

// ── Types ────────────────────────────────────────────────────────────────────
interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    notes: string;
    createdAt: string;
}

interface HistoryEntry {
    date: string;
    time: string;
    service: string;
    staff: string;
    status: "confirmed" | "pending" | "cancelled" | "completed";
}

const STATUS_COLOR: Record<string, string> = {
    confirmed: theme.success, pending: theme.warning, cancelled: theme.danger, completed: theme.neutral,
};

const INITIAL_CUSTOMERS: Customer[] = [
    { id: "c1", name: "Maria Cruz", email: "maria.cruz@email.com", phone: "+63 917 123 4567", notes: "Prefers morning appointments.", createdAt: "2024-11-02" },
    { id: "c2", name: "Juan Dela Cruz", email: "juan.delacruz@email.com", phone: "+63 918 234 5678", notes: "", createdAt: "2024-12-15" },
    { id: "c3", name: "Ana Gonzales", email: "ana.gonzales@email.com", phone: "+63 919 345 6789", notes: "Allergic to latex.", createdAt: "2025-01-08" },
    { id: "c4", name: "Carlos Tan", email: "carlos.tan@email.com", phone: "+63 920 456 7890", notes: "", createdAt: "2025-02-20" },
    { id: "c5", name: "Liza Ramos", email: "liza.ramos@email.com", phone: "+63 921 567 8901", notes: "Long-term therapy patient.", createdAt: "2024-09-10" },
    { id: "c6", name: "Pedro Aquino", email: "pedro.aquino@email.com", phone: "+63 922 678 9012", notes: "", createdAt: "2025-03-05" },
];

// Mock history keyed by customer id
const HISTORY: Record<string, HistoryEntry[]> = {
    c1: [
        { date: "2025-06-10", time: "09:00", service: "Consultation", staff: "Dr. Santos", status: "confirmed" },
        { date: "2025-05-12", time: "09:30", service: "Follow-up", staff: "Dr. Santos", status: "completed" },
        { date: "2025-04-02", time: "10:00", service: "Consultation", staff: "Dr. Santos", status: "completed" },
    ],
    c2: [
        { date: "2025-06-10", time: "10:30", service: "Follow-up", staff: "Dr. Reyes", status: "confirmed" },
        { date: "2025-03-18", time: "11:00", service: "Check-up", staff: "Dr. Reyes", status: "completed" },
    ],
    c3: [
        { date: "2025-06-10", time: "13:00", service: "Check-up", staff: "Dr. Lim", status: "pending" },
    ],
    c4: [
        { date: "2025-06-09", time: "14:00", service: "Consultation", staff: "Dr. Santos", status: "completed" },
        { date: "2025-02-21", time: "09:00", service: "Consultation", staff: "Dr. Santos", status: "completed" },
    ],
    c5: [
        { date: "2025-06-09", time: "15:00", service: "Therapy", staff: "Dr. Reyes", status: "cancelled" },
        { date: "2025-05-26", time: "15:00", service: "Therapy", staff: "Dr. Reyes", status: "completed" },
        { date: "2025-05-12", time: "15:00", service: "Therapy", staff: "Dr. Reyes", status: "completed" },
    ],
    c6: [],
};

const emptyForm = { name: "", email: "", phone: "", notes: "" };

export default function CustomersPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
    const [search, setSearch] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [deleteTarget, setDeleteTarget] = useState<Customer | null>(null);
    const [historyTarget, setHistoryTarget] = useState<Customer | null>(null);

    const filtered = useMemo(() => {
        if (!search.trim()) return customers;
        const q = search.toLowerCase();
        return customers.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q));
    }, [customers, search]);

    const openCreate = () => {
        setEditingId(null);
        setForm(emptyForm);
        setModalOpen(true);
    };

    const openEdit = (c: Customer) => {
        setEditingId(c.id);
        setForm({ name: c.name, email: c.email, phone: c.phone, notes: c.notes });
        setModalOpen(true);
    };

    const handleSave = () => {
        if (!form.name.trim() || !form.email.trim()) return;
        if (editingId) {
            setCustomers((prev) => prev.map((c) => (c.id === editingId ? { ...c, ...form } : c)));
        } else {
            const newCustomer: Customer = { id: `c${Date.now()}`, ...form, createdAt: new Date().toISOString().slice(0, 10) };
            setCustomers((prev) => [newCustomer, ...prev]);
        }
        setModalOpen(false);
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        setCustomers((prev) => prev.filter((c) => c.id !== deleteTarget.id));
        setDeleteTarget(null);
    };

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: theme.bg, fontFamily: "system-ui, sans-serif" }}>
            <PageBackground />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active="Customers" />

            <div className="flex-1 min-w-0 relative z-10">
                <Topbar
                    title="Customers"
                    subtitle={`${filtered.length} of ${customers.length} customers`}
                    onMenuClick={() => setSidebarOpen(true)}
                    action={<PrimaryButton onClick={openCreate}>+ New Customer</PrimaryButton>}
                />

                <main className="p-5 lg:p-8 flex flex-col gap-5">
                    {/* Search */}
                    <div className="relative max-w-md">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke={theme.textFaint} strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by name, email, or phone..."
                            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none"
                            style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}
                        />
                    </div>

                    {/* Customer grid */}
                    {filtered.length === 0 ? (
                        <Panel><EmptyState icon="👥" title="No customers found" desc="Try a different search term or add a new customer." action={<PrimaryButton onClick={openCreate}>+ New Customer</PrimaryButton>} /></Panel>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((c) => {
                                const hist = HISTORY[c.id] ?? [];
                                return (
                                    <div key={c.id} className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: theme.bgPanel, borderColor: theme.border, backdropFilter: "blur(16px)" }}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ background: theme.gradient }}>
                                                    {c.name.split(" ").map((n) => n[0]).join("")}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-semibold text-white">{c.name}</div>
                                                    <div className="text-xs" style={{ color: theme.textFaint }}>Since {c.createdAt}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.accentBlue }}>
                                                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                                                </button>
                                                <button onClick={() => setDeleteTarget(c)} className="p-1.5 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.danger }}>
                                                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1.5 text-xs" style={{ color: theme.textSecondary }}>
                                            <div className="flex items-center gap-2">
                                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke={theme.textFaint} strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                                <span className="truncate">{c.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke={theme.textFaint} strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                                {c.phone}
                                            </div>
                                        </div>

                                        {c.notes && (
                                            <p className="text-xs rounded-lg px-3 py-2" style={{ backgroundColor: "rgba(255,255,255,0.03)", color: theme.textMuted }}>{c.notes}</p>
                                        )}

                                        <button
                                            onClick={() => setHistoryTarget(c)}
                                            className="text-xs font-medium flex items-center justify-between rounded-lg px-3 py-2 transition-colors hover:bg-white/5"
                                            style={{ backgroundColor: "rgba(255,255,255,0.03)", color: theme.accentBlue }}
                                        >
                                            <span>{hist.length} appointment{hist.length !== 1 ? "s" : ""}</span>
                                            <span>View history →</span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </main>
            </div>

            {/* ── Create/Edit Modal ── */}
            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingId ? "Edit Customer" : "New Customer"}
                footer={
                    <>
                        <SecondaryButton onClick={() => setModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton onClick={handleSave} disabled={!form.name.trim() || !form.email.trim()}>
                            {editingId ? "Save Changes" : "Add Customer"}
                        </PrimaryButton>
                    </>
                }
            >
                <InputField label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="e.g. Maria Cruz" required />
                <InputField label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} type="email" placeholder="e.g. maria@email.com" required />
                <InputField label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="e.g. +63 917 123 4567" />
                <TextareaField label="Notes (optional)" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="Allergies, preferences, special instructions..." />
            </Modal>

            {/* ── Delete Confirmation ── */}
            <Modal
                open={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                title="Delete Customer"
                maxWidth="max-w-sm"
                footer={
                    <>
                        <SecondaryButton onClick={() => setDeleteTarget(null)}>Cancel</SecondaryButton>
                        <SecondaryButton danger onClick={handleDelete}>Delete</SecondaryButton>
                    </>
                }
            >
                <p className="text-sm" style={{ color: theme.textSecondary }}>
                    Are you sure you want to delete <strong className="text-white">{deleteTarget?.name}</strong>? Their appointment history will remain on record but the customer profile cannot be recovered.
                </p>
            </Modal>

            {/* ── Appointment History Modal ── */}
            <Modal open={!!historyTarget} onClose={() => setHistoryTarget(null)} title={`${historyTarget?.name ?? ""} — Appointment History`} footer={<SecondaryButton onClick={() => setHistoryTarget(null)}>Close</SecondaryButton>}>
                {historyTarget && (() => {
                    const hist = HISTORY[historyTarget.id] ?? [];
                    return hist.length === 0 ? (
                        <EmptyState icon="📋" title="No appointment history" desc="This customer hasn't had any appointments yet." />
                    ) : (
                        <div className="flex flex-col gap-2">
                            {hist.map((h, i) => (
                                <div key={i} className="flex items-center justify-between rounded-xl px-4 py-3" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                                    <div>
                                        <div className="text-sm font-medium text-white">{h.service}</div>
                                        <div className="text-xs" style={{ color: theme.textFaint }}>{h.date} · {h.time} · {h.staff}</div>
                                    </div>
                                    <Badge label={h.status} color={STATUS_COLOR[h.status]} />
                                </div>
                            ))}
                        </div>
                    );
                })()}
            </Modal>
        </div>
    );
}