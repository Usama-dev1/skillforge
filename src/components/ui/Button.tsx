import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border-2 border-gold-border bg-gold text-white hover:brightness-95",
  secondary: "border border-line bg-surface-secondary text-ink hover:bg-surface-tertiary",
  ghost: "border border-transparent text-ink hover:bg-surface-secondary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

// WHY: exporting the class string lets <Link> look like a button without nesting
// an <a> inside a <button>, which would be invalid HTML.
export function buttonStyles(variant: ButtonVariant = "primary", size: ButtonSize = "md"): string {
  return [
    "inline-flex items-center justify-center gap-2 rounded font-bold transition",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
  ].join(" ");
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  return <button className={`${buttonStyles(variant, size)} ${className}`} {...props} />;
}
