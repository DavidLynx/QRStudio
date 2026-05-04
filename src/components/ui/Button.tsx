import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-blue-600 via-cyan-600 to-violet-600 text-white shadow-lg shadow-blue-600/20 hover:brightness-105",
  secondary:
    "bg-white text-ink ring-1 ring-slate-200 hover:bg-sky-50 hover:ring-sky-200",
  ghost: "text-slate-700 hover:bg-slate-100 hover:text-ink",
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-semibold transition duration-200 active:scale-[0.98]",
        variants[variant],
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
