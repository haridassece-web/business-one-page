import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "highlight";
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
  children: React.ReactNode;
}

const VARIANT_MAP = {
  default: "bg-[#10243D]/85 border border-[#2563EB]/25",
  elevated: "bg-[#10243D] border border-[#2563EB]/35 shadow-xl shadow-black/30",
  highlight:
    "bg-gradient-to-br from-[#10243D] via-[#0c1d33] to-[#071426] border border-[#22D3EE]/45 shadow-2xl shadow-[#2563EB]/15",
};

const PADDING_MAP = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

/**
 * Reusable navy glass card container (#10243D surface, #2563EB / #22D3EE accents).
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
    ? "hover:border-[#22D3EE]/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#2563EB]/20 transition-all duration-300"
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
