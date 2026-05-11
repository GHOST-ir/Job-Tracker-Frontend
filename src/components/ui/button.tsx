import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition",
        "focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:ring-offset-0",
        variant === "primary" &&
          "bg-violet-600 text-white hover:bg-violet-500",
        variant === "ghost" &&
          "bg-transparent text-white/90 hover:bg-white/5",
        size === "md" && "h-10 px-4 text-sm",
        size === "sm" && "h-8 px-3 text-xs",
        className
      )}
      {...props}
    />
  );
}
