import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  surface?: "navy" | "deep" | "slate";
  divider?: boolean;
  children: React.ReactNode;
}

const SURFACE_CLASSES = {
  navy: "bg-[#071426]",
  deep: "bg-[#050f1d]",
  slate: "bg-[#10243D]",
};

/**
 * Standardized page section using Dark Navy (#071426) and Secondary (#10243D) surfaces.
 */
export function Section({
  id,
  surface = "navy",
  divider = true,
  className = "",
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 overflow-hidden ${SURFACE_CLASSES[surface]} ${
        divider ? "border-b border-[#2563EB]/20" : ""
      } ${className}`}
      {...rest}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl space-y-4 mb-12 md:mb-14 ${alignClass} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10243D] border border-[#22D3EE]/35 text-xs font-mono-code font-bold uppercase tracking-widest text-[#22D3EE]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#AAB8CA] text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

export default Section;
