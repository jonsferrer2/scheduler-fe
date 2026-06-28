"use client";
import { useState } from "react";
import {
    PageBackground, Sidebar, Topbar, Panel, Modal, PrimaryButton, SecondaryButton,
    InputField, SelectField, TextareaField, EmptyState, theme,
} from "@/public/shared";

// ── Types ────────────────────────────────────────────────────────────────────
interface BusinessInfo {
    name: string;
    email: string;
    phone: string;
    address: string;
    description: string;
}

interface DayHours {
    day: string;
    open: boolean;
    start: string;
    end: string;
}

interface Service {
    id: string;
    name: string;
    durationMin: number;
    price: string;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const emptyServiceForm = { name: "", durationMin: "30", price: "" };

export default function SettingsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [savedToast, setSavedToast] = useState<string | null>(null);

    // ── Business info ──
    const [info, setInfo] = useState<BusinessInfo>({
        name: "Schedula Wellness Clinic",
        email: "admin@schedula.io",
        phone: "+63 2 8123 4567",
        address: "3rd Floor, Greenfield Tower, Quezon City, Metro Manila",
        description: "A multi-specialty clinic offering consultations, therapy, and wellness check-ups.",
    });

    // ── Business hours ──
    const [hours, setHours] = useState<DayHours[]>([
        { day: "Monday", open: true, start: "08:00", end: "17:00" },
        { day: "Tuesday", open: true, start: "08:00", end: "17:00" },
        { day: "Wednesday", open: true, start: "08:00", end: "17:00" },
        { day: "Thursday", open: true, start: "08:00", end: "17:00" },
        { day: "Friday", open: true, start: "08:00", end: "17:00" },
        { day: "Saturday", open: true, start: "09:00", end: "13:00" },
        { day: "Sunday", open: false, start: "09:00", end: "13:00" },
    ]);

    // ── Services ──
    const [services, setServices] = useState<Service[]>([
        { id: "s1", name: "Consultation", durationMin: 30, price: "₱800" },
        { id: "s2", name: "Follow-up", durationMin: 20, price: "₱500" },
        { id: "s3", name: "Check-up", durationMin: 30, price: "₱600" },
        { id: "s4", name: "Therapy", durationMin: 60, price: "₱1,200" },
    ]);
    const [serviceModalOpen, setServiceModalOpen] = useState(false);
    const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
    const [serviceForm, setServiceForm] = useState(emptyServiceForm);
    const [deleteServiceTarget, setDeleteServiceTarget] = useState<Service | null>(null);

    // ── Scheduling config ──
    const [defaultDuration, setDefaultDuration] = useState("30");
    const [slotInterval, setSlotInterval] = useState("15");
    const [bufferTime, setBufferTime] = useState("0");

    const flashSaved = (msg: string) => {
        setSavedToast(msg);
        setTimeout(() => setSavedToast(null), 2500);
    };

    const updateHour = (day: string, patch: Partial<DayHours>) => {
        setHours((prev) => prev.map((h) => (h.day === day ? { ...h, ...patch } : h)));
    };

    const openCreateService = () => {
        setEditingServiceId(null);
        setServiceForm(emptyServiceForm);
        setServiceModalOpen(true);
    };
    const openEditService = (s: Service) => {
        setEditingServiceId(s.id);
        setServiceForm({ name: s.name, durationMin: String(s.durationMin), price: s.price });
        setServiceModalOpen(true);
    };
    const handleSaveService = () => {
        if (!serviceForm.name.trim()) return;
        if (editingServiceId) {
            setServices((prev) => prev.map((s) => (s.id === editingServiceId ? { ...s, name: serviceForm.name, durationMin: Number(serviceForm.durationMin), price: serviceForm.price } : s)));
        } else {
            setServices((prev) => [...prev, { id: `s${Date.now()}`, name: serviceForm.name, durationMin: Number(serviceForm.durationMin), price: serviceForm.price }]);
        }
        setServiceModalOpen(false);
        flashSaved("Service saved");
    };
    const handleDeleteService = () => {
        if (!deleteServiceTarget) return;
        setServices((prev) => prev.filter((s) => s.id !== deleteServiceTarget.id));
        setDeleteServiceTarget(null);
        flashSaved("Service removed");
    };

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: theme.bg, fontFamily: "system-ui, sans-serif" }}>
            <PageBackground />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active="Settings" />

            <div className="flex-1 min-w-0 relative z-10">
                <Topbar title="Settings" subtitle="Manage your business profile and scheduling rules" onMenuClick={() => setSidebarOpen(true)} />

                <main className="p-5 lg:p-8 flex flex-col gap-6 max-w-4xl">

                    {/* Toast */}
                    {savedToast && (
                        <div className="fixed top-20 right-6 z-200 px-4 py-2.5 rounded-xl text-sm font-medium text-white flex items-center gap-2 shadow-2xl" style={{ background: theme.gradient }}>
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
                            {savedToast}
                        </div>
                    )}

                    {/* ── Business Information ── */}
                    <Panel title="Business Information">
                        <div className="px-5 pb-5 flex flex-col gap-1">
                            <InputField label="Business name" value={info.name} onChange={(v) => setInfo({ ...info, name: v })} required />
                            <div className="grid grid-cols-2 gap-4">
                                <InputField label="Email" value={info.email} onChange={(v) => setInfo({ ...info, email: v })} type="email" />
                                <InputField label="Phone" value={info.phone} onChange={(v) => setInfo({ ...info, phone: v })} />
                            </div>
                            <InputField label="Address" value={info.address} onChange={(v) => setInfo({ ...info, address: v })} />
                            <TextareaField label="Description" value={info.description} onChange={(v) => setInfo({ ...info, description: v })} rows={3} />
                            <div className="flex justify-end mt-1">
                                <PrimaryButton onClick={() => flashSaved("Business information saved")}>Save Changes</PrimaryButton>
                            </div>
                        </div>
                    </Panel>

                    {/* ── Business Hours ── */}
                    <Panel title="Business Hours">
                        <div className="px-5 pb-5 flex flex-col gap-2">
                            {hours.map((h) => (
                                <div key={h.day} className="flex items-center gap-4 py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                                    <button
                                        onClick={() => updateHour(h.day, { open: !h.open })}
                                        className="w-10 h-5.5 rounded-full relative transition-colors shrink-0"
                                        style={{ backgroundColor: h.open ? "#2563eb" : "rgba(255,255,255,0.1)", height: "22px" }}
                                    >
                                        <span className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform" style={{ transform: h.open ? "translateX(18px)" : "translateX(0)" }} />
                                    </button>
                                    <span className="text-sm w-24 shrink-0" style={{ color: h.open ? "white" : theme.textFaint }}>{h.day}</span>
                                    {h.open ? (
                                        <div className="flex items-center gap-2 flex-1">
                                            <input type="time" value={h.start} onChange={(e) => updateHour(h.day, { start: e.target.value })} className="px-3 py-1.5 rounded-lg text-xs border focus:outline-none" style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }} />
                                            <span className="text-xs" style={{ color: theme.textFaint }}>to</span>
                                            <input type="time" value={h.end} onChange={(e) => updateHour(h.day, { end: e.target.value })} className="px-3 py-1.5 rounded-lg text-xs border focus:outline-none" style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }} />
                                        </div>
                                    ) : (
                                        <span className="text-xs flex-1" style={{ color: theme.textGhost }}>Closed</span>
                                    )}
                                </div>
                            ))}
                            <div className="flex justify-end mt-3">
                                <PrimaryButton onClick={() => flashSaved("Business hours saved")}>Save Changes</PrimaryButton>
                            </div>
                        </div>
                    </Panel>

                    {/* ── Services ── */}
                    <Panel
                        title="Services"
                        action={<button onClick={openCreateService} className="text-xs font-medium" style={{ color: theme.accentBlue }}>+ Add service</button>}
                    >
                        {services.length === 0 ? (
                            <EmptyState icon="🗂" title="No services yet" desc="Add a service to start accepting bookings." action={<PrimaryButton onClick={openCreateService}>+ Add Service</PrimaryButton>} />
                        ) : (
                            <div className="flex flex-col">
                                {services.map((s, i) => (
                                    <div key={s.id} className="flex items-center justify-between px-5 py-3" style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                                        <div>
                                            <div className="text-sm font-medium text-white">{s.name}</div>
                                            <div className="text-xs" style={{ color: theme.textFaint }}>{s.durationMin} min · {s.price || "No price set"}</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => openEditService(s)} className="p-1.5 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.accentBlue }}>
                                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                                            </button>
                                            <button onClick={() => setDeleteServiceTarget(s)} className="p-1.5 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.danger }}>
                                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Panel>

                    {/* ── Appointment Duration & Slot Interval ── */}
                    <Panel title="Scheduling Rules">
                        <div className="px-5 pb-5 flex flex-col gap-1">
                            <p className="text-xs mb-3" style={{ color: theme.textMuted }}>
                                These defaults apply when creating new appointments and determine how time slots appear on the calendar.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <SelectField
                                    label="Default appointment duration"
                                    value={defaultDuration}
                                    onChange={setDefaultDuration}
                                    options={[{ value: "15", label: "15 minutes" }, { value: "30", label: "30 minutes" }, { value: "45", label: "45 minutes" }, { value: "60", label: "60 minutes" }]}
                                />
                                <SelectField
                                    label="Calendar slot interval"
                                    value={slotInterval}
                                    onChange={setSlotInterval}
                                    options={[{ value: "10", label: "10 minutes" }, { value: "15", label: "15 minutes" }, { value: "30", label: "30 minutes" }, { value: "60", label: "60 minutes" }]}
                                />
                                <SelectField
                                    label="Buffer between appointments"
                                    value={bufferTime}
                                    onChange={setBufferTime}
                                    options={[{ value: "0", label: "No buffer" }, { value: "5", label: "5 minutes" }, { value: "10", label: "10 minutes" }, { value: "15", label: "15 minutes" }]}
                                />
                            </div>
                            <div className="flex justify-end mt-3">
                                <PrimaryButton onClick={() => flashSaved("Scheduling rules saved")}>Save Changes</PrimaryButton>
                            </div>
                        </div>
                    </Panel>
                </main>
            </div>

            {/* ── Service Create/Edit Modal ── */}
            <Modal
                open={serviceModalOpen}
                onClose={() => setServiceModalOpen(false)}
                title={editingServiceId ? "Edit Service" : "Add Service"}
                maxWidth="max-w-md"
                footer={
                    <>
                        <SecondaryButton onClick={() => setServiceModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton onClick={handleSaveService} disabled={!serviceForm.name.trim()}>{editingServiceId ? "Save Changes" : "Add Service"}</PrimaryButton>
                    </>
                }
            >
                <InputField label="Service name" value={serviceForm.name} onChange={(v) => setServiceForm({ ...serviceForm, name: v })} placeholder="e.g. Consultation" required />
                <div className="grid grid-cols-2 gap-4">
                    <SelectField label="Duration" value={serviceForm.durationMin} onChange={(v) => setServiceForm({ ...serviceForm, durationMin: v })} options={[{ value: "15", label: "15 min" }, { value: "20", label: "20 min" }, { value: "30", label: "30 min" }, { value: "45", label: "45 min" }, { value: "60", label: "60 min" }]} />
                    <InputField label="Price (optional)" value={serviceForm.price} onChange={(v) => setServiceForm({ ...serviceForm, price: v })} placeholder="e.g. ₱800" />
                </div>
            </Modal>

            {/* ── Service Delete Confirmation ── */}
            <Modal
                open={!!deleteServiceTarget}
                onClose={() => setDeleteServiceTarget(null)}
                title="Delete Service"
                maxWidth="max-w-sm"
                footer={
                    <>
                        <SecondaryButton onClick={() => setDeleteServiceTarget(null)}>Cancel</SecondaryButton>
                        <SecondaryButton danger onClick={handleDeleteService}>Delete</SecondaryButton>
                    </>
                }
            >
                <p className="text-sm" style={{ color: theme.textSecondary }}>
                    Remove <strong className="text-white">{deleteServiceTarget?.name}</strong> from your services list? Existing appointments using this service won't be affected.
                </p>
            </Modal>
        </div>
    );
}