import { LoginForm } from "@/components/login/LoginForm";
import { isValidUser } from "@/lib/api/auth";
import { CalendarLogo } from "@/public/icons";
import { redirect } from "next/navigation";

export default async function LoginPage() {

	const isValid = await isValidUser();

	if (isValid.isSuccess) {
		redirect("/appointment");
	}

	return (
		<div className="min-h-screen flex" style={{ backgroundColor: "#070b14", fontFamily: "system-ui, sans-serif" }}>

			{/* ── Background ── */}
			<div className="fixed inset-0 overflow-hidden pointer-events-none">
				<svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
					<defs>
						<pattern id="lgrid" width="60" height="60" patternUnits="userSpaceOnUse">
							<path d="M 60 0 L 0 0 0 60" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
						</pattern>
					</defs>
					<rect width="100%" height="100%" fill="url(#lgrid)" />
				</svg>
				<div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
					style={{ background: "radial-gradient(ellipse,#2563eb 0%,transparent 70%)", filter: "blur(100px)" }} />
				<div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-10"
					style={{ backgroundColor: "#7c3aed", filter: "blur(80px)" }} />
			</div>

			{/* ── Left panel (desktop only) ── */}
			<div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-14 relative">
				{/* Center content */}
				<div>
					<div className="flex items-center gap-3 mb-10">
						<CalendarLogo width={52} height={52} />
						<div>
							<div className="text-xl font-bold tracking-tight text-white">
								Schedula<span style={{ color: "#60a5fa" }}>.io</span>
							</div>
							<div className="text-xs tracking-widest" style={{ color: "#475569" }}>ADMIN PORTAL</div>
						</div>
					</div>

					<h2 className="text-4xl font-bold mb-4 leading-tight text-white" style={{ fontFamily: "'Georgia', serif" }}>
						Your scheduling<br />command center.
					</h2>
					<p className="text-sm leading-relaxed mb-10" style={{ color: "#64748b", maxWidth: "340px" }}>
						Manage appointments, staff, and clients from one powerful dashboard built for teams that move fast.
					</p>

					{/* Mini feature list */}
					<div className="flex flex-col gap-3">
						{[
							"Real-time appointment tracking",
							"Automated SMS & email reminders",
							"Staff availability management",
							"Analytics & reporting dashboard",
						].map(f => (
							<div key={f} className="flex items-center gap-3">
								<div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
									style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}>
									<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="white" strokeWidth="3">
										<path d="M20 6L9 17l-5-5" />
									</svg>
								</div>
								<span className="text-sm" style={{ color: "#94a3b8" }}>{f}</span>
							</div>
						))}
					</div>
				</div>

				{/* Testimonial */}
				<div className="rounded-2xl border p-5" style={{ backgroundColor: "rgba(15,23,42,0.6)", borderColor: "rgba(255,255,255,0.06)" }}>
					<p className="text-sm italic mb-3" style={{ color: "#94a3b8" }}>
						"Schedula cut our no-show rate by 58% in the first month. The admin portal is incredibly intuitive."
					</p>
					<div className="flex items-center gap-2">
						<div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
							style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}>DS</div>
						<div>
							<div className="text-xs font-medium text-white">Dr. Santos</div>
							<div className="text-xs" style={{ color: "#475569" }}>Clinic Director, MedGroup PH</div>
						</div>
					</div>
				</div>
			</div>

			{/* ── Right panel — form ── */}
			<div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 relative z-10">
				<div className="w-full max-w-md">

					{/* Mobile logo */}
					<div className="lg:hidden flex items-center gap-2.5 mb-10">
						<CalendarLogo width={36} height={36} />
						<div>
							<div className="font-bold text-white">Schedula<span style={{ color: "#60a5fa" }}>.io</span></div>
							<div className="text-xs tracking-widest" style={{ color: "#475569" }}>ADMIN PORTAL</div>
						</div>
					</div>

					<LoginForm />

					{/* Footer note */}
					<p className="text-center mt-5 text-xs" style={{ color: "#475569" }}>
						By continuing, you agree to our{" "}
						<span style={{ color: "#60a5fa" }}>Terms of Service</span>
						{" "}and{" "}
						<span style={{ color: "#60a5fa" }}>Privacy Policy</span>
					</p>
				</div>
			</div>
		</div>
	);
}