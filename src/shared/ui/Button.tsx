import cn from "classnames";
import type { ButtonHTMLAttributes } from "react";

export function Button({
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm",
        "hover:bg-gray-50 active:scale-[0.99] transition",
        className
      )}
      {...rest}
    />
  );
}
