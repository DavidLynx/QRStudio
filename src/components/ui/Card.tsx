import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200/80 bg-white/90 shadow-soft backdrop-blur-xl transition duration-300 hover:border-sky-200/90 hover:shadow-glow",
        className,
      )}
      {...props}
    />
  );
}
