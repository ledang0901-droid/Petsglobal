export default function DealerIllustration() {
    return (
        <div className="dealer-illustration" aria-hidden="true">
            <svg viewBox="0 0 320 220" role="img" focusable="false">
                <defs>
                    <linearGradient id="dealer-bg" x1="0" x2="1" y1="0" y2="1">
                        <stop offset="0%" stopColor="#e7f1ff" />
                        <stop offset="100%" stopColor="#eafaf2" />
                    </linearGradient>
                    <linearGradient id="dealer-accent" x1="0" x2="1" y1="0" y2="1">
                        <stop offset="0%" stopColor="#1b6ef3" />
                        <stop offset="100%" stopColor="#2fb36f" />
                    </linearGradient>
                </defs>
                <rect x="16" y="20" width="288" height="180" rx="28" fill="url(#dealer-bg)" />
                <circle cx="70" cy="70" r="26" fill="#d7e7ff" />
                <circle cx="250" cy="160" r="22" fill="#daf5e6" />
                <rect x="60" y="108" width="120" height="62" rx="14" fill="#ffffff" />
                <rect x="72" y="122" width="58" height="10" rx="5" fill="#d6e6ff" />
                <rect x="72" y="140" width="80" height="10" rx="5" fill="#cfeedd" />
                <rect x="200" y="76" width="70" height="52" rx="14" fill="#ffffff" />
                <path
                    d="M215 112h26l8 10v16h-34z"
                    fill="#e9f2ff"
                />
                <circle cx="222" cy="146" r="8" fill="#1b6ef3" opacity="0.85" />
                <circle cx="248" cy="146" r="8" fill="#2fb36f" opacity="0.85" />
                <path
                    d="M90 88c8-14 24-22 42-22 20 0 38 11 45 27"
                    stroke="url(#dealer-accent)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                />
                <circle cx="178" cy="99" r="9" fill="#2fb36f" />
                <circle cx="92" cy="92" r="7" fill="#1b6ef3" />
            </svg>
        </div>
    );
}
