type LoaderProps = {
  visible: boolean;
  label?: string;
};

export function Loader({ visible, label = "Loading 3D model" }: LoaderProps) {
  if (!visible) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
      <div className="glass-panel flex items-center gap-3 rounded-full px-5 py-3 text-xs uppercase tracking-[0.26em] text-slate-100/85">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent shadow-spotlight" />
        <span>{label}</span>
      </div>
    </div>
  );
}
