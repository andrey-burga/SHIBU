interface LandingHeaderProps {
  onOpenStudio: () => void;
  onOpenPro: () => void;
  userName?: string | null;
}

export function LandingHeader({ onOpenStudio, onOpenPro, userName }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F6F4F0]/92 backdrop-blur-sm border-b border-[#E5E2DC]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark element */}
        <a
          href="#top"
          className="font-editorial text-[22px] font-semibold tracking-[0.14em] text-[#141413] whitespace-nowrap shrink-0"
        >
          SHIBUI
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#6E6D6A]">
          <a
            href="#esencias"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Esencias
          </a>
          <a
            href="#plantillas"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Plantillas
          </a>
          <button
            type="button"
            onClick={onOpenPro}
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
          >
            {userName ? userName.split(' ')[0] : 'Pro'}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onOpenStudio}
          className="px-4 md:px-5 py-2.5 bg-[#111111] text-[#FAF9F6] text-xs md:text-sm font-medium hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Abrir Estudio
        </button>
      </div>
    </header>
  );
}
