'use client'

import { registerAction } from "@/app/actions/auth.actions";
import { useRootPageStore } from "@/app/store";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

// ── Google Icon ───────────────────────────────────────────────────────────────
function GoogleIcon() {
    return (
        <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
    );
}

function LoginContent() {

    const router = useRouter();

    const loginForm = useRootPageStore(state => state.loginForm);
    const loadingLogin = useRootPageStore(state => state.loadingLogin);
    const errorMessage = useRootPageStore(state => state.errorMessage);

    const onChangeLoginForm = useRootPageStore(state => state.onChangeLoginForm);
    const onHandleLogin = useRootPageStore(state => state.onHandleLogin);

    const [showPass, setShowPass] = useState(false);

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        const res = await onHandleLogin();
        if (res) {
            return router.push("/appointment");
        }
    };

    return (


        <div className="rounded-2xl border p-8" style={{ backgroundColor: "rgba(15,23,42,0.8)", borderColor: "rgba(59,130,246,0.2)", backdropFilter: "blur(20px)" }}>
            <h2 className="text-xl font-semibold text-white mb-1">
                Welcome back
            </h2>
            <p className="text-sm mb-6" style={{ color: "#64748b" }}>
                Sign in to your admin dashboard
            </p>

            {/* Google */}
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-sm font-medium border transition-all duration-200 hover:border-blue-500/40 mb-5"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "#cbd5e1" }}>
                <GoogleIcon />
                Continue with Google
            </button>

            <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
                <span className="text-xs" style={{ color: "#475569" }}>OR</span>
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
            </div>
            <form onSubmit={handleSubmit}>
                {errorMessage && <p className="mb-4 text-red-500 tracking-wider font-semibold text-xs">
                    {errorMessage}
                </p>}
                {/* Email */}
                <div className="mb-4">
                    <label className="block text-xs font-medium mb-2" style={{ color: "#94a3b8" }}>Email</label>
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#475569" strokeWidth="2">
                            <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <input
                            type="email"
                            value={loginForm.email}
                            onChange={e => onChangeLoginForm({ email: e.target.value })}
                            placeholder="admin@clinic.com"
                            className="w-full pl-9 pr-4 py-3 rounded-xl text-sm border focus:outline-none transition-all"
                            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "#e2e8f0" }} />
                    </div>
                </div>

                {/* Password */}
                <div className="mb-2">
                    <label className="block text-xs font-medium mb-2" style={{ color: "#94a3b8" }}>Password</label>
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#475569" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <input type={showPass ? "text" : "password"}
                            value={loginForm.password}
                            onChange={e => onChangeLoginForm({ password: e.target.value })}
                            placeholder="••••••••"
                            className="w-full pl-9 pr-10 py-3 rounded-xl text-sm border focus:outline-none transition-all"
                            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "#e2e8f0" }} />
                        <button type="button" onClick={() => setShowPass(!showPass)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs transition-colors hover:text-white"
                            style={{ color: "#475569" }}>
                            {showPass ? "hide" : "show"}
                        </button>
                    </div>
                </div>

                <div className="flex justify-end mb-6 mt-2">
                    <button className="text-xs transition-colors hover:text-blue-300" style={{ color: "#60a5fa" }}>
                        Forgot password?
                    </button>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
                    style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}
                    disabled={loadingLogin || !Boolean(loginForm.email) || !Boolean(loginForm.password)}>
                    {loadingLogin ? (
                        <>
                            <svg className="animate-spin" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" strokeWidth="2">
                                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
                            </svg>
                            Signing in...
                        </>
                    ) : (
                        "Sign in →"
                    )}
                </button>
            </form>

            {/* Status */}
            <div className="flex items-center justify-center gap-2 mt-5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs" style={{ color: "#64748b" }}>All systems operational</span>
            </div>
        </div >
    )
}

function RegisterContent() {

    const router = useRouter();

    const registerForm = useRootPageStore(state => state.registerForm);
    const loadingRegister = useRootPageStore(state => state.loadingRegister);
    const errorMessage = useRootPageStore(state => state.errorMessage);

    const onChangeRegisterForm = useRootPageStore(state => state.onChangeRegisterForm);
    const onHandleRegister = useRootPageStore(state => state.onHandleRegister);

    const [showPass, setShowPass] = useState(false);
    const [registerSuccess, setRegisterSuccess] = useState(false);

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        const res = await onHandleRegister();
        if (res) {
            setRegisterSuccess(true);
        }
    };

    useEffect(() => {
        if (registerSuccess) {
            toast.success("Register success !");

            setTimeout(() => {
                setRegisterSuccess(true);
                router.replace("/");
            }, 500);
        }
    }, [registerSuccess]);

    return (
        <div className="rounded-2xl border p-8" style={{ backgroundColor: "rgba(15,23,42,0.8)", borderColor: "rgba(59,130,246,0.2)", backdropFilter: "blur(20px)" }}>
            <h2 className="text-xl font-semibold text-white mb-1">
                Create your account
            </h2>
            <p className="text-sm mb-6" style={{ color: "#64748b" }}>
                Start managing appointments today
            </p>

            {/* Google */}
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-sm font-medium border transition-all duration-200 hover:border-blue-500/40 mb-5"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "#cbd5e1" }}>
                <GoogleIcon />
                Continue with Google
            </button>

            <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
                <span className="text-xs" style={{ color: "#475569" }}>OR</span>
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
            </div>

            {/* Email */}
            <form onSubmit={handleSubmit}>
                {errorMessage && <p className="mb-4 text-red-500 tracking-wider font-semibold text-xs">
                    {errorMessage}
                </p>}
                <div className="mb-4">
                    <label className="block text-xs font-medium mb-2" style={{ color: "#94a3b8" }}>Email</label>
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#475569" strokeWidth="2">
                            <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <input
                            type="email"
                            value={registerForm.email}
                            onChange={e => onChangeRegisterForm({ email: e.target.value })}
                            placeholder="admin@clinic.com"
                            className="w-full pl-9 pr-4 py-3 rounded-xl text-sm border focus:outline-none transition-all"
                            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "#e2e8f0" }} />
                    </div>
                </div>

                {/* Password */}
                <div className="mb-2">
                    <label className="block text-xs font-medium mb-2" style={{ color: "#94a3b8" }}>Password</label>
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#475569" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <input
                            type={showPass ? "text" : "password"}
                            value={registerForm.password}
                            onChange={e => onChangeRegisterForm({ password: e.target.value })}
                            placeholder="••••••••"
                            className="w-full pl-9 pr-10 py-3 rounded-xl text-sm border focus:outline-none transition-all"
                            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "#e2e8f0" }} />
                        <button type="button" onClick={() => setShowPass(!showPass)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs transition-colors hover:text-white"
                            style={{ color: "#475569" }}>
                            {showPass ? "hide" : "show"}
                        </button>
                    </div>
                </div>

                <div className="mb-6" />

                {/* Submit */}
                <button type="submit"
                    className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-xl flex items-center justify-center gap-2"
                    style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}
                    disabled={loadingRegister}>
                    {loadingRegister ? (
                        <>
                            <svg className="animate-spin" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" strokeWidth="2">
                                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
                            </svg>
                            Signing in...
                        </>
                    ) : (
                        "Create account →"
                    )}
                </button>
            </form>

            {/* Status */}
            <div className="flex items-center justify-center gap-2 mt-5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs" style={{ color: "#64748b" }}>All systems operational</span>
            </div>
        </div>
    )

}

export function LoginForm() {

    const tab = useRootPageStore(state => state.tab);
    const setTab = useRootPageStore(state => state.setTab);

    return (
        <React.Fragment>
            <div className="flex rounded-xl p-1 mb-8" style={{ backgroundColor: "#0f172a" }}>
                <button onClick={() => setTab("login")}
                    className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize"
                    style={tab === "login"
                        ? { background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "white" }
                        : { color: "#64748b" }}>
                    Login
                </button>
                <button onClick={() => setTab("register")}
                    className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize"
                    style={tab === "register"
                        ? { background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "white" }
                        : { color: "#64748b" }}>
                    Register
                </button>
            </div>
            {tab === "login" && <LoginContent />}
            {tab === "register" && <RegisterContent />}
        </React.Fragment>
    )
}