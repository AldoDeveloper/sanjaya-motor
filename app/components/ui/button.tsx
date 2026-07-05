import { cn } from "@/app/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
  className?: string;
  children: ReactNode;
};

const variants = {
  primary:
    "bg-[#0F4CFF] text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700",
  secondary:
    "bg-white text-zinc-950 shadow-lg shadow-black/10 hover:bg-zinc-100 dark:bg-zinc-100 dark:text-zinc-950",
  outline:
    "border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20 dark:border-white/15",
  ghost:
    "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10",
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10 p-0",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex min-w-0 items-center justify-center gap-2 rounded-md text-center font-semibold leading-tight transition focus:outline-none focus:ring-2 focus:ring-[#0F4CFF] focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "inline-flex min-w-0 items-center justify-center gap-2 rounded-md text-center font-semibold leading-tight transition focus:outline-none focus:ring-2 focus:ring-[#0F4CFF] focus:ring-offset-2",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
