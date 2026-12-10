// High-contrast, village-friendly bespoke SVG illustrations (zero network dependency)
(function () {
  window.RescueAI = window.RescueAI || {};

  function NeedHelpIllustration({ className = 'w-20 h-20' }) {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#FEE2E2" />
        {/* Flood water waves */}
        <path
          d="M12 86c10-6 20 6 30 0s20 6 30 0 20 6 36 0v22H12V86z"
          fill="#38BDF8"
          opacity="0.85"
        />
        <path
          d="M14 96c10-5 20 5 30 0s20 5 30 0 20 5 32 0"
          fill="none"
          stroke="#0284C7"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Person raising hand */}
        <circle cx="56" cy="48" r="13" fill="#92400E" />
        <path
          d="M36 86c2-16 10-24 20-24s18 8 20 24"
          fill="#DC2626"
        />
        {/* Raised arm */}
        <path
          d="M68 68 L84 30"
          stroke="#92400E"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx="85" cy="26" r="6" fill="#92400E" />
        {/* SOS signal arcs */}
        <path d="M92 20c5 4 7 10 5 16" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M99 16c7 6 10 15 7 24" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  function CanHelpIllustration({ className = 'w-20 h-20' }) {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#DCFCE7" />
        {/* Heart aura */}
        <path
          d="M60 36c-6-10-22-8-22 6 0 12 22 25 22 25s22-13 22-25c0-14-16-16-22-6z"
          fill="#22C55E"
          opacity="0.25"
        />
        {/* Helping hand reaching down */}
        <path
          d="M20 42 L48 58 L64 50"
          fill="none"
          stroke="#15803D"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Supported hand reaching up */}
        <path
          d="M100 82 L68 62 L54 70"
          fill="none"
          stroke="#92400E"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Warm clasp glow */}
        <circle cx="60" cy="60" r="11" fill="#FBBF24" opacity="0.7" />
        <path d="M53 60l5 5 10-10" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  function SuppliesIllustration({ className = 'w-20 h-20' }) {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#DBEAFE" />
        {/* Water bottle */}
        <rect x="34" y="34" width="28" height="58" rx="8" fill="#0EA5E9" />
        <rect x="41" y="23" width="14" height="11" rx="3" fill="#0369A1" />
        <rect x="34" y="52" width="28" height="16" fill="#E0F2FE" />
        <path d="M48 56c-3 4-4 6-4 8a4 4 0 008 0c0-2-1-4-4-8z" fill="#0284C7" />
        {/* Aid box */}
        <rect x="64" y="56" width="32" height="32" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
        <path d="M80 64v16M72 72h16" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  }

  function WaterIllustration({ className = 'w-16 h-16' }) {
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#E0F2FE" />
        <rect x="32" y="24" width="32" height="54" rx="9" fill="#0284C7" />
        <rect x="39" y="15" width="18" height="10" rx="3" fill="#0369A1" />
        <rect x="32" y="42" width="32" height="18" fill="#BAE6FD" />
        <path d="M48 45c-4 5-5 7-5 9a5 5 0 0010 0c0-2-1-4-5-9z" fill="#0369A1" />
      </svg>
    );
  }

  function FoodIllustration({ className = 'w-16 h-16' }) {
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FEF3C7" />
        <path d="M22 50h52c0 16-12 26-26 26S22 66 22 50z" fill="#EA580C" />
        <path d="M26 50c4-12 14-18 22-18s18 6 22 18H26z" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
        <path d="M38 22c0 4 4 6 2 10M48 20c0 4 4 6 2 10M58 22c0 4 4 6 2 10" stroke="#D97706" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  function MedicineIllustration({ className = 'w-16 h-16' }) {
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FCE7F3" />
        <rect x="20" y="30" width="56" height="42" rx="8" fill="#FFFFFF" stroke="#DB2777" strokeWidth="3.5" />
        <path d="M38 30v-6a4 4 0 014-4h12a4 4 0 014 4v6" fill="none" stroke="#DB2777" strokeWidth="3.5" />
        <path d="M48 41v20M38 51h20" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  function DoctorIllustration({ className = 'w-16 h-16' }) {
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#DCFCE7" />
        <circle cx="48" cy="34" r="13" fill="#92400E" />
        <rect x="42" y="18" width="12" height="8" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
        <path d="M48 20v4M46 22h4" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 78c2-18 12-26 24-26s22 8 24 26" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
        <path d="M38 56c0 10 4 16 10 16s10-6 10-16" fill="none" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="48" cy="74" r="4" fill="#047857" />
      </svg>
    );
  }

  function SignLanguageAvatar({ playing = false, step = 0, compact = false }) {
    // Step 0: Help | Step 1: Coming | Step 2: Stay Safe
    const leftArmPaths = [
      'M62 84 L42 66 L54 52',
      'M62 84 L38 72 L48 56',
      'M62 84 L46 66 L64 68'
    ];
    const rightArmPaths = [
      'M98 84 L116 66 L102 48',
      'M98 84 L114 58 L92 50',
      'M98 84 L112 66 L94 68'
    ];
    const currentStep = step % 3;

    return (
      <svg
        viewBox="0 0 160 130"
        className={compact ? 'w-full h-36' : 'w-full h-48'}
        aria-label="Sign Language Interpreter Avatar"
      >
        <defs>
          <linearGradient id="signBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E3A5F" />
          </linearGradient>
        </defs>
        <rect width="160" height="130" rx="14" fill="url(#signBg)" />
        {/* Soft studio halo */}
        <circle cx="80" cy="64" r="46" fill="#38BDF8" opacity="0.1" />
        {/* Torso */}
        <path d="M52 128c2-26 12-40 28-40s26 14 28 40H52z" fill="#0D9488" />
        {/* Head & warm smile */}
        <circle cx="80" cy="48" r="18" fill="#B45309" />
        <path d="M62 45c2-12 34-14 36 0" fill="#1E293B" />
        <circle cx="74" cy="46" r="2.2" fill="#111827" />
        <circle cx="86" cy="46" r="2.2" fill="#111827" />
        <path d="M74 54c4 4 8 4 12 0" fill="none" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
        {/* Animated signing arms */}
        <path
          d={leftArmPaths[currentStep]}
          fill="none"
          stroke="#B45309"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: 'all 0.35s ease-in-out' }}
        />
        <path
          d={rightArmPaths[currentStep]}
          fill="none"
          stroke="#B45309"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: 'all 0.35s ease-in-out' }}
        />
        {/* Hand highlight rings when playing */}
        {playing && (
          <g>
            <circle cx={currentStep === 0 ? 54 : currentStep === 1 ? 48 : 64} cy={currentStep === 2 ? 68 : 54} r="8" fill="none" stroke="#FACC15" strokeWidth="2" opacity="0.85" />
            <circle cx={currentStep === 0 ? 102 : currentStep === 1 ? 92 : 94} cy={currentStep === 2 ? 68 : 49} r="8" fill="none" stroke="#FACC15" strokeWidth="2" opacity="0.85" />
          </g>
        )}
      </svg>
    );
  }

  window.RescueAI.Illustrations = {
    NeedHelpIllustration,
    CanHelpIllustration,
    SuppliesIllustration,
    WaterIllustration,
    FoodIllustration,
    MedicineIllustration,
    DoctorIllustration,
    SignLanguageAvatar
  };
})();
