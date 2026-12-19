import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "highlight";
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
  children: React.ReactNode;
}

const VARIANT_MAP = {
  default: "bg-[#071128]/90 border border-blue-500/20",
  elevated: "bg-gradient-to-b from-[#0b1938] to-[#060f24] border border-blue-400/25 shadow-xl shadow-blue-950/40",
  highlight: "bg-gradient-to-br from-[#0d1f47] via-[#081430] to-[#050c1f] border border-cyan-400/40 shadow-2xl shadow-cyan-950/30",
};

const PADDING_MAP = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

/**
 * Reusable navy glass card container with consistent border, elevation, and hover states.
 */
export default function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  className = "",
  children,
  ...rest
}: CardProps) {
  const hoverClasses = interactive
    ? "hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300"
    : "";

  return (
    <div
      className={`rounded-2xl backdrop-blur-md ${VARIANT_MAP[variant]} ${PADDING_MAP[padding]} ${hoverClasses} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
