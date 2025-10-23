import cn from "classnames";
type Variant = "neutral" | "national" | "municipal";
export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const styles =
    variant === "national"
      ? "bg-lime-200/60 text-green-800"
      : variant === "municipal"
      ? "bg-yellow-300/70 text-yellow-900"
      : "bg-gray-100 text-gray-700";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-0.5 text-xs",
        styles,
        className
      )}>
      {children}
    </span>
  );
}
