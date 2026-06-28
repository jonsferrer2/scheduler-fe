export function CalendarLogo({ width = 40, height = 40 }) {
    return (
        <svg viewBox="0 0 200 200" width={width} height={height} xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="loginLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
            </defs>
            <rect width="200" height="200" rx="40" fill="url(#loginLogoGrad)" />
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
            {[["M", 48], ["T", 72], ["W", 96], ["T", 120], ["F", 144]].map(([d, x]) => (
                <text key={x} x={x} y="108" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="system-ui">{d}</text>
            ))}
            {[[1, 48], [2, 72], [3, 96], [4, 120], [5, 144]].map(([n, x]) => (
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