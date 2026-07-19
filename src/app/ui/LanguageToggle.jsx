export function LanguageToggle({ value, onChange, options = [] }) {
  return (
    <div className="flex bg-surface-container-high p-1 rounded-md border border-outline-variant">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={`px-md py-1 text-label-md font-semibold rounded-md shadow-sm transition-all cursor-pointer ${
            value === opt.id
              ? "bg-surface-container-lowest text-primary"
              : "text-on-surface-variant hover:text-primary transition-colors"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
