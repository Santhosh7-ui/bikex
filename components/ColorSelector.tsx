import type { ColorOption } from "@/lib/colors";

type ColorSelectorProps = {
  colors: ColorOption[];
  selectedColor: string;
  onSelect: (color: string) => void;
};

export function ColorSelector({ colors, selectedColor, onSelect }: ColorSelectorProps) {
  return (
    <aside className="glass-panel absolute right-4 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3 rounded-2xl p-3 md:right-6 md:p-4">
      <p className="text-[10px] uppercase tracking-[0.26em] text-slate-300/90">Color</p>
      <div className="flex flex-col gap-2">
        {colors.map((color) => {
          const isActive = color.hex.toLowerCase() === selectedColor.toLowerCase();
          return (
            <button
              key={color.id}
              type="button"
              title={color.name}
              onClick={() => onSelect(color.hex)}
              className={`relative h-9 w-9 rounded-full border transition-transform duration-300 hover:scale-110 ${
                isActive ? "border-white/90" : "border-white/25"
              }`}
              style={{ backgroundColor: color.hex }}
              aria-label={`Select ${color.name}`}
              aria-pressed={isActive}
            >
              <span
                className={`absolute inset-0 rounded-full ring-2 ring-offset-2 ring-offset-slate-900/80 transition-opacity duration-300 ${
                  isActive ? "opacity-100 ring-white/85" : "opacity-0 ring-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
