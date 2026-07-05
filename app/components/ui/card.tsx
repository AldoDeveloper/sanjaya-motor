import { cn } from "@/app/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-zinc-200 bg-white shadow-sm transition dark:border-white/10 dark:bg-zinc-950",
        className,
      )}
      {...props}
    />
  );
}
