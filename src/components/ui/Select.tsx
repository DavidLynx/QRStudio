type SelectProps = {
  label: string;
  onChange?: (value: string) => void;
  options: string[];
  value?: string;
};

export function Select({ label, onChange, options, value }: SelectProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      <select
        className="h-11 rounded-lg border border-slate-200 bg-white/90 px-3 text-sm outline-none transition hover:border-sky-200 focus:border-accent focus:ring-4 focus:ring-sky-200/50"
        onChange={(event) => onChange?.(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
