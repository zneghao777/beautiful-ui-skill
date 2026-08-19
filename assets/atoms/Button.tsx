"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "danger"
  | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "sm" | "md";
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-surface hover:opacity-90",
  secondary: "bg-surface text-ink shadow-btn hover:bg-hover",
  accent: "bg-accent text-white hover:brightness-105",
  success: "bg-green text-white hover:brightness-105",
  danger: "bg-red text-white hover:brightness-105",
  ghost: "text-ink-2 hover:bg-hover hover:text-ink",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "primary", size = "md", className = "", type = "button", ...props },
    ref,
  ) {
    const dimensions = size === "sm" ? "h-7 px-2.5 text-[12px]" : "h-8 px-3 text-[12.5px]";
    return (
      <button
        ref={ref}
        type={type}
        className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-control font-medium transition-[background-color,color,filter,opacity,transform] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 ${dimensions} ${variants[variant]} ${className}`}
        {...props}
      />
    );
  },
);
