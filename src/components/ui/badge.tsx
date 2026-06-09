import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  children,
}: {
  className?: string;
  variant?: "default" | "gold" | "outline";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        variant === "default" && "bg-navy text-white dark:bg-white/10 dark:text-white",
        variant === "gold" && "bg-gold text-navy",
        variant === "outline" && "border border-border-color text-foreground/80",
        className
      )}
    >
      {children}
    </span>
  );
}
