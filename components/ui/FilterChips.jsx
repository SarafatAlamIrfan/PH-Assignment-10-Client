"use client";

// multi select chips (used for industry and work type filters)
export default function FilterChips({ options, selected, onChange }) {
  const toggle = (option) => {
    onChange(
      selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option]
    );
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            onClick={() => toggle(option)}
            aria-pressed={active}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              active
                ? "border-primary bg-primary text-primary-content"
                : "border-base-300 bg-base-100 hover:border-primary/60"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
