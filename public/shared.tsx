"use client";
import { type ReactNode, type ButtonHTMLAttributes } from "react";

// ════════════════════════════════════════════════════════════════════════════
// THEME TOKENS — Bold Geometric (shared across all Schedula.io pages)
// ════════════════════════════════════════════════════════════════════════════
export const theme = {
    bg: "#070b14",
    bgPanel: "rgba(15,23,42,0.7)",
    bgPanelSolid: "#0f172a",
    bgInput: "rgba(255,255,255,0.04)",
    border: "rgba(255,255,255,0.07)",
    borderInput: "rgba(255,255,255,0.1)",
    borderAccent: "rgba(59,130,246,0.2)",
    gradient: "linear-gradient(135deg,#2563eb,#7c3aed)",
    textPrimary: "#ffffff",
    textSecondary: "#94a3b8",
    textMuted: "#64748b",
    textFaint: "#475569",
    textGhost: "#334155",
    accentBlue: "#60a5fa",
    accentBlueLight: "#93c5fd",
    success: "#22c55e",
    warning: "#f59e0b",
    danger: "#ef4444",
    neutral: "#64748b",
};

// ════════════════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════════════════
export interface LogoProps {
    width?: number;
    height?: number;
}

export interface NavItem {
    icon: string;
    label: string;
    href: string;
}

export interface SidebarProps {
    open: boolean;
    onClose: () => void;
    active: string;
}

export interface PanelProps {
    title?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
    noPadding?: boolean;
}

export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    footer?: ReactNode;
    maxWidth?: string;
}

export interface BadgeProps {
    label: string;
    color: string;
    dot?: boolean;
}

export interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    fullWidth?: boolean;
}

export interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    fullWidth?: boolean;
    danger?: boolean;
}

export interface InputFieldProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    type?: string;
    placeholder?: string;
    required?: boolean;
}

export interface SelectFieldProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    options: { value: string; label: string }[];
    required?: boolean;
}

export interface TextareaFieldProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
    rows?: number;
}

// ════════════════════════════════════════════════════════════════════════════
// BACKGROUND TEXTURE — grid + glow, used on every page
// ════════════════════════════════════════════════════════════════════════════
export function PageBackground() {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="sharedgrid" width="60" height="60" patternUnits="userSpaceOnUse">
                        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#sharedgrid)" />
            </svg>
            <div
                className="absolute top-0 right-0 w-[600px] h-[400px] rounded-full opacity-10"
                style={{ background: "radial-gradient(ellipse,#7c3aed 0%,transparent 70%)", filter: "blur(80px)" }}
            />
        </div>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// LOGO
// ════════════════════════════════════════════════════════════════════════════
export function CalendarLogo({ width = 32, height = 32 }: LogoProps) {
    return (
        <svg viewBox="0 0 200 200" width={width} height={height} xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="sharedLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
            </defs>
            <rect width="200" height="200" rx="40" fill="url(#sharedLogoGrad)" />
            <circle cx="164" cy="22" r="4" fill="rgba(255,255,255,0.15)" />
            <circle cx="180" cy="22" r="4" fill="rgba(255,255,255,0.15)" />
            <circle cx="164" cy="38" r="4" fill="rgba(255,255,255,0.15)" />
            <circle cx="180" cy="38" r="4" fill="rgba(255,255,255,0.15)" />
            <rect x="28" y="58" width="144" height="116" rx="12" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <rect x="28" y="58" width="144" height="34" rx="12" fill="rgba(255,255,255,0.18)" />
            <rect x="28" y="78" width="144" height="14" fill="rgba(255,255,255,0.18)" />
            <rect x="68" y="44" width="10" height="26" rx="5" fill="white" opacity="0.9" />
            <rect x="122" y="44" width="10" height="26" rx="5" fill="white" opacity="0.9" />
            <text x="100" y="82" textAnchor="middle" fill="white" fontSize="13" fontWeight="700" fontFamily="system-ui" letterSpacing="2">JUNE</text>
            {([["M", 48], ["T", 72], ["W", 96], ["T", 120], ["F", 144]] as [string, number][]).map(([d, x]) => (
                <text key={x} x={x} y="108" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="system-ui">{d}</text>
            ))}
            {([[1, 48], [2, 72], [3, 96], [4, 120], [5, 144]] as [number, number][]).map(([n, x]) => (
                <text key={x} x={x} y="126" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="system-ui">{n}</text>
            ))}
            <text x="48" y="148" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="system-ui">8</text>
            <text x="72" y="148" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="system-ui">9</text>
            <circle cx="96" cy="142" r="14" fill="white" opacity="0.95" />
            <text x="96" y="147" textAnchor="middle" fill="#2563eb" fontSize="12" fontWeight="700" fontFamily="system-ui">10</text>
            <text x="120" y="148" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="system-ui">11</text>
            <text x="144" y="148" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="system-ui">12</text>
            <circle cx="48" cy="157" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="120" cy="157" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="144" cy="157" r="3" fill="rgba(255,255,255,0.35)" />
        </svg>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// SIDEBAR — shared nav across all module pages
// ════════════════════════════════════════════════════════════════════════════
const NAV_ITEMS: NavItem[] = [
    { icon: "▦", label: "Dashboard", href: "/dashboard" },
    { icon: "📅", label: "Calendar", href: "/calendar" },
    { icon: "📋", label: "Appointments", href: "/appointments" },
    { icon: "👥", label: "Customers", href: "/customers" },
    { icon: "📊", label: "Reports", href: "/reports" },
    { icon: "⚙", label: "Settings", href: "/settings" },
];

export function Sidebar({ open, onClose, active }: SidebarProps) {
    return (
        <>
            {open && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={onClose} />}
            <aside
                className={`fixed lg:sticky top-0 left-0 h-screen w-64 z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
                style={{ backgroundColor: "#0a0f1c", borderRight: "1px solid rgba(255,255,255,0.06)" }}
            >
                <div className="flex items-center gap-2.5 px-6 py-6">
                    <CalendarLogo width={32} height={32} />
                    <span className="font-bold text-white tracking-tight">
                        Schedula<span style={{ color: theme.accentBlue }}>.io</span>
                    </span>
                </div>

                <nav className="flex-1 px-3 flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => {
                        const isActive = item.label === active;
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-left"
                                style={isActive
                                    ? { background: theme.gradient, color: "white", fontWeight: 600 }
                                    : { color: theme.textMuted }}
                            >
                                <span className="text-base w-5 text-center">{item.icon}</span>
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                <div className="px-4 py-5 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ background: theme.gradient }}>
                            AS
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-white truncate">Dr. Ana Santos</div>
                            <div className="text-xs truncate" style={{ color: theme.textFaint }}>Clinic Admin</div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// TOPBAR — shared page header
// ════════════════════════════════════════════════════════════════════════════
export function Topbar({
    title,
    subtitle,
    onMenuClick,
    action,
}: {
    title: string;
    subtitle?: string;
    onMenuClick: () => void;
    action?: ReactNode;
}) {
    return (
        <header
            className="flex items-center justify-between px-5 lg:px-8 py-5 border-b sticky top-0 z-30"
            style={{ borderColor: "rgba(255,255,255,0.06)", backgroundColor: "rgba(7,11,20,0.85)", backdropFilter: "blur(16px)" }}
        >
            <div className="flex items-center gap-4">
                <button className="lg:hidden text-white" onClick={onMenuClick}>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12h18M3 6h18M3 18h18" />
                    </svg>
                </button>
                <div>
                    <h1 className="text-lg font-bold text-white" style={{ fontFamily: "'Georgia', serif" }}>{title}</h1>
                    {subtitle && <p className="text-xs hidden sm:block" style={{ color: theme.textFaint }}>{subtitle}</p>}
                </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">{action}</div>
        </header>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// PANEL — content card wrapper
// ════════════════════════════════════════════════════════════════════════════
export function Panel({ title, action, children, className = "", noPadding }: PanelProps) {
    return (
        <div className={`rounded-2xl border ${className}`} style={{ backgroundColor: theme.bgPanel, borderColor: theme.border, backdropFilter: "blur(16px)" }}>
            {title && (
                <div className="flex items-center justify-between px-5 pt-5 pb-4">
                    <h3 className="text-sm font-semibold text-white">{title}</h3>
                    {action}
                </div>
            )}
            {noPadding ? children : <div className={title ? "" : "p-5"}>{children}</div>}
        </div>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// MODAL — used by all CRUD forms
// ════════════════════════════════════════════════════════════════════════════
export function Modal({ open, onClose, title, children, footer, maxWidth = "max-w-lg" }: ModalProps) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70" style={{ backdropFilter: "blur(4px)" }} onClick={onClose} />
            <div
                className={`relative w-full ${maxWidth} rounded-2xl border max-h-[90vh] overflow-y-auto`}
                style={{ backgroundColor: "#0f1729", borderColor: theme.borderAccent }}
            >
                <div className="flex items-center justify-between px-6 py-5 border-b sticky top-0 z-10" style={{ borderColor: "rgba(255,255,255,0.06)", backgroundColor: "#0f1729" }}>
                    <h3 className="text-base font-semibold text-white">{title}</h3>
                    <button onClick={onClose} className="p-1 rounded-lg transition-colors hover:bg-white/5" style={{ color: theme.textMuted }}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="px-6 py-5">{children}</div>
                {footer && (
                    <div className="flex items-center justify-end gap-3 px-6 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// BUTTONS
// ════════════════════════════════════════════════════════════════════════════
export function PrimaryButton({ children, fullWidth, className = "", ...props }: PrimaryButtonProps) {
    return (
        <button
            {...props}
            className={`${fullWidth ? "w-full" : ""} px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 ${className}`}
            style={{ background: theme.gradient }}
        >
            {children}
        </button>
    );
}

export function SecondaryButton({ children, fullWidth, danger, className = "", ...props }: SecondaryButtonProps) {
    return (
        <button
            {...props}
            className={`${fullWidth ? "w-full" : ""} px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 hover:border-white/20 ${className}`}
            style={{
                backgroundColor: danger ? "rgba(239,68,68,0.08)" : "rgba(255,255,255,0.04)",
                borderColor: danger ? "rgba(239,68,68,0.3)" : theme.borderInput,
                color: danger ? "#f87171" : "#cbd5e1",
            }}
        >
            {children}
        </button>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// FORM FIELDS
// ════════════════════════════════════════════════════════════════════════════
export function InputField({ label, value, onChange, type = "text", placeholder, required }: InputFieldProps) {
    return (
        <div className="mb-4">
            <label className="block text-xs font-medium mb-2" style={{ color: theme.textSecondary }}>
                {label}{required && <span style={{ color: theme.danger }}> *</span>}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-all"
                style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}
            />
        </div>
    );
}

export function SelectField({ label, value, onChange, options, required }: SelectFieldProps) {
    return (
        <div className="mb-4">
            <label className="block text-xs font-medium mb-2" style={{ color: theme.textSecondary }}>
                {label}{required && <span style={{ color: theme.danger }}> *</span>}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-all"
                style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}
            >
                {options.map((o) => (
                    <option key={o.value} value={o.value} style={{ backgroundColor: "#0f1729" }}>{o.label}</option>
                ))}
            </select>
        </div>
    );
}

export function TextareaField({ label, value, onChange, placeholder, rows = 3 }: TextareaFieldProps) {
    return (
        <div className="mb-4">
            <label className="block text-xs font-medium mb-2" style={{ color: theme.textSecondary }}>{label}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={rows}
                className="w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-all resize-none"
                style={{ backgroundColor: theme.bgInput, borderColor: theme.borderInput, color: "#e2e8f0" }}
            />
        </div>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// BADGE
// ════════════════════════════════════════════════════════════════════════════
export function Badge({ label, color, dot = true }: BadgeProps) {
    return (
        <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium capitalize"
            style={{ backgroundColor: `${color}1f`, color }}
        >
            {dot && <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />}
            {label}
        </span>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// EMPTY STATE
// ════════════════════════════════════════════════════════════════════════════
export function EmptyState({ icon, title, desc, action }: { icon: string; title: string; desc: string; action?: ReactNode }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="text-4xl mb-4 opacity-50">{icon}</div>
            <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
            <p className="text-xs mb-5 max-w-xs" style={{ color: theme.textMuted }}>{desc}</p>
            {action}
        </div>
    );
}