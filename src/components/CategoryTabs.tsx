"use client";

// Row of type filters with an underline that draws under the active one.
export default function CategoryTabs({
  categories,
  value,
  onChange,
  className = "",
}: {
  categories: string[];
  value: string;
  onChange: (c: string) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Filter by type"
      className={`flex gap-x-7 overflow-x-auto whitespace-nowrap md:gap-x-9 [scrollbar-width:none] ${className}`}
    >
      {categories.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          aria-pressed={value === c}
          className="group relative pb-1.5 text-[0.65rem] font-light uppercase tracking-[0.25em] md:text-xs"
        >
          <span className={`transition-opacity duration-500 ${value === c ? "opacity-100" : "opacity-50 group-hover:opacity-90"}`}>
            {c}
          </span>
          <span
            className={`absolute inset-x-0 bottom-0 h-px origin-left bg-ink transition-transform duration-700 ${
              value === c ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
