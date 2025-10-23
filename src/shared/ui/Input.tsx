import cn from "classnames";
import type { InputHTMLAttributes } from "react";

export function Input({
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none",
        "focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500",
        className
      )}
      {...rest}
    />
  );
}
