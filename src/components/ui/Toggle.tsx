type ToggleProps = {
  label: string;
  onChange?: (checked: boolean) => void;
  checked?: boolean;
};

export function Toggle({ label, checked = false, onChange }: ToggleProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
      <input
        checked={checked}
        className="h-4 w-4 rounded border-slate-300 accent-accent"
        onChange={(event) => onChange?.(event.target.checked)}
        type="checkbox"
      />
      {label}
    </label>
  );
}
