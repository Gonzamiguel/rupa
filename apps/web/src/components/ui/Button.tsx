import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "success" | "danger" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, PropsWithChildren {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-slate-200 text-slate-950 hover:bg-white",
  success: "bg-kitchen-success text-white hover:brightness-110",
  danger: "bg-kitchen-danger text-white hover:brightness-110",
  ghost: "bg-slate-800 text-slate-100 hover:bg-slate-700",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  fullWidth = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "min-h-14 rounded-2xl px-6 text-base font-semibold transition focus:outline-none focus:ring-2 focus:ring-slate-400",
        variantClasses[variant],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
