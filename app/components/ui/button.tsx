"use client"

import React from "react";
import cn from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function Button({ variant = "default", size = "md", className, children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-md font-medium focus:outline-none focus:ring-2";
  const sizeMap: Record<string, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };
  const variants: Record<string, string> = {
    default: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    outline: "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
  };

  return (
    <button className={cn(base, sizeMap[size], variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export default Button;
