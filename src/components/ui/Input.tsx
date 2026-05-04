import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function Input({ label, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      <input
        className="h-11 rounded-lg border border-slate-200 bg-white/90 px-3 text-sm outline-none transition placeholder:text-slate-400 hover:border-sky-200 focus:border-accent focus:ring-4 focus:ring-sky-200/50"
        {...props}
      />
    </label>
  );
}
