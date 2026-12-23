import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-indigo-700 text-white hover:bg-press-hover",
  dark: "bg-indigo-950 text-white hover:bg-night-2",
  outline: "border border-charcoal-300 bg-surface text-indigo-950 hover:border-indigo-700 hover:bg-sun-100",
  ghost: "text-charcoal-700 hover:bg-bg-alt",
  whatsapp: "bg-[#15803d] text-white hover:brightness-95",
};

const sizeClasses: Record<Size, string> = {
  sm: "rounded-md px-4 py-2 min-h-[42px] text-[15px]",
  md: "rounded-lg px-6 py-3 min-h-[50px] text-base",
  lg: "rounded-[26px_26px_10px_10px] px-7 py-3.5 min-h-[58px] text-lg",
};

const base =
  "inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends CommonProps {
  href: string;
}

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", size = "md", children, className = "" } = props;
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const rest = { ...(props as NativeButtonProps) } as Record<string, unknown>;
  for (const k of ["href", "variant", "size", "className", "children"]) delete rest[k];
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
