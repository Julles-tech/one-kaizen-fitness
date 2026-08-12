import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-md border border-line bg-surface transition-colors duration-200",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  className,
  variant = "electric",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "electric" | "ember" | "neutral";
}) {
  const variants = {
    electric: "bg-electric/10 text-electric border-electric/30",
    ember: "bg-ember/10 text-ember border-ember/30",
    neutral: "bg-steel/10 text-steel border-steel/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
