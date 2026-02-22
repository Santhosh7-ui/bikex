type Viewer360ButtonProps = {
  active: boolean;
  onClick: () => void;
};

export function Viewer360Button({ active, onClick }: Viewer360ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute bottom-5 right-5 z-30 h-16 w-16 rounded-full border text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 md:bottom-8 md:right-8 ${
        active
          ? "border-cyan-200/80 bg-cyan-300/20 text-cyan-100 shadow-spotlight"
          : "border-white/35 bg-slate-900/50 text-slate-100 hover:scale-105 hover:border-cyan-200/70"
      }`}
      aria-pressed={active}
      aria-label="Toggle 360 degree view"
    >
      360°
    </button>
  );
}
