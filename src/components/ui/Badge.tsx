import { cn } from "@/lib/cn";

type BadgeColor = "blue" | "amber" | "green" | "rose" | "violet" | "slate";

const colorClasses: Record<BadgeColor, string> = {
  blue: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  green: "bg-green-500/15 text-green-300 border-green-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  slate: "bg-slate-500/15 text-slate-300 border-slate-500/30",
};

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  color?: BadgeColor;
};

export function Badge({ className, color = "slate", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        colorClasses[color],
        className
      )}
      {...props}
    />
  );
}
