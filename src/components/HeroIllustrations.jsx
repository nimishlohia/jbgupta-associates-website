export function HeroIllustration({ type }) {
  if (type === 'services') {
    return (
      <svg viewBox="0 0 420 340" className="w-full max-w-[390px] drop-shadow-2xl" fill="none">
        <rect x="24" y="28" width="372" height="270" rx="22" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeOpacity="0.35" />
        <rect x="48" y="54" width="150" height="106" rx="14" fill="#FFFFFF" fillOpacity="0.95" />
        <circle cx="80" cy="88" r="16" fill="#0F766E" />
        <path d="M74 88l4 4 8-8" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="64" y="118" width="110" height="10" rx="5" fill="#0B1F3A" />
        <rect x="64" y="136" width="80" height="7" rx="3.5" fill="#64748B" />
        <rect x="218" y="54" width="154" height="106" rx="14" fill="#0B1F3A" stroke="#C9963B" strokeWidth="1.5" />
        <rect x="236" y="78" width="84" height="10" rx="5" fill="#C9963B" />
        <rect x="236" y="102" width="118" height="36" rx="8" fill="#132D52" />
        <path d="M248 128l22-14 20 8 34-20" stroke="#14B8A6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="48" y="178" width="324" height="94" rx="14" fill="#FFFFFF" fillOpacity="0.95" />
        <rect x="70" y="202" width="120" height="11" rx="5.5" fill="#0B1F3A" />
        <rect x="70" y="224" width="185" height="8" rx="4" fill="#64748B" />
        <rect x="292" y="200" width="60" height="50" rx="10" fill="#0F766E" fillOpacity="0.14" />
        <rect x="304" y="224" width="10" height="18" rx="3" fill="#0F766E" />
        <rect x="319" y="216" width="10" height="26" rx="3" fill="#C9963B" />
        <rect x="334" y="209" width="10" height="33" rx="3" fill="#0B1F3A" />
      </svg>
    );
  }

  if (type === 'about') {
    return (
      <svg viewBox="0 0 420 340" className="w-full max-w-[390px] drop-shadow-2xl" fill="none">
        <circle cx="210" cy="170" r="135" fill="#FFFFFF" fillOpacity="0.12" stroke="#FFFFFF" strokeOpacity="0.25" />
        <circle cx="210" cy="170" r="98" fill="#0B1F3A" fillOpacity="0.82" stroke="#C9963B" strokeWidth="2.5" />
        <path
          d="M210 100 L268 125 V173 C268 212 243 245 210 258 C177 245 152 212 152 173 V125 L210 100Z"
          fill="#0F766E"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path d="M188 175 l15 15 30-32" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="52" y="250" width="128" height="50" rx="12" fill="#FFFFFF" fillOpacity="0.95" />
        <rect x="70" y="268" width="90" height="12" rx="6" fill="#0B1F3A" />
        <rect x="242" y="38" width="132" height="50" rx="12" fill="#FFFFFF" fillOpacity="0.95" />
        <rect x="262" y="56" width="90" height="12" rx="6" fill="#0F766E" />
      </svg>
    );
  }

  if (type === 'careers') {
    return (
      <svg viewBox="0 0 420 340" className="w-full max-w-[390px] drop-shadow-2xl" fill="none">
        <rect x="44" y="240" width="54" height="65" rx="8" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="116" y="195" width="54" height="110" rx="8" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="188" y="145" width="54" height="160" rx="8" fill="#FFFFFF" fillOpacity="0.95" />
        <rect x="260" y="95" width="54" height="210" rx="8" fill="#FFFFFF" />
        <rect x="332" y="45" width="54" height="260" rx="8" fill="#C9963B" />
        <path d="M68 210 L142 168 L215 120 L287 70 L358 26" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
        <circle cx="358" cy="26" r="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="3" />
      </svg>
    );
  }

  // Default: consulting
  return (
    <svg viewBox="0 0 440 340" className="w-full max-w-[410px] drop-shadow-2xl" fill="none">
      <rect x="34" y="34" width="372" height="252" rx="22" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="34" y="34" width="372" height="44" rx="22" fill="#0B1F3A" />
      <circle cx="62" cy="56" r="6" fill="#C9963B" />
      <circle cx="82" cy="56" r="6" fill="#14B8A6" />
      <circle cx="102" cy="56" r="6" fill="#38BDF8" />
      <rect x="135" y="50" width="140" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.25" />
      {/* Financial Growth Bars */}
      <rect x="64" y="180" width="32" height="72" rx="6" fill="#CBD5E1" />
      <rect x="110" y="156" width="32" height="96" rx="6" fill="#0F766E" fillOpacity="0.7" />
      <rect x="156" y="132" width="32" height="120" rx="6" fill="#0F766E" />
      <rect x="202" y="110" width="32" height="142" rx="6" fill="#C9963B" />
      {/* Right summary widgets */}
      <rect x="256" y="102" width="124" height="68" rx="12" fill="#F1F5F9" />
      <circle cx="284" cy="136" r="16" fill="#0B1F3A" />
      <path d="M278 136l4 4 8-8" stroke="#C9963B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="310" y="124" width="54" height="9" rx="4.5" fill="#0B1F3A" />
      <rect x="310" y="140" width="38" height="7" rx="3.5" fill="#0F766E" />
      <rect x="256" y="184" width="124" height="68" rx="12" fill="#0B1F3A" />
      <rect x="274" y="204" width="84" height="9" rx="4.5" fill="#94A3B8" />
      <rect x="274" y="222" width="66" height="14" rx="5" fill="#C9963B" />
      {/* Floating Badge */}
      <rect x="220" y="256" width="196" height="54" rx="14" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="248" cy="283" r="14" fill="#C9963B" />
      <rect x="272" y="274" width="118" height="8" rx="4" fill="#FFFFFF" />
      <rect x="272" y="288" width="82" height="6" rx="3" fill="#CBD5E1" />
    </svg>
  );
}
