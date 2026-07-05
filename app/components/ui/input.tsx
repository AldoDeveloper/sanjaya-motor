import { cn } from "@/app/lib/utils";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-500 focus:border-[#0F4CFF] focus:ring-2 focus:ring-[#0F4CFF]/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-none rounded-md border border-zinc-200 bg-white px-3 py-3 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-500 focus:border-[#0F4CFF] focus:ring-2 focus:ring-[#0F4CFF]/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white",
        className,
      )}
      {...props}
    />
  );
}
