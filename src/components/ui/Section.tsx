import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  surface?: "navy" | "deep" | "slate";
  divider?: boolean;
  children: React.ReactNode;
}

const SURFACE_CLASSES = {
  navy: "bg-[#04091a]",
  deep: "bg-[#020612]",
  slate: "bg-[#071128]",
};

/**
 * Standardized page section with uniform container width, vertical rhythm, and navy surface palette.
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
        divider ? "border-b border-blue-500/15" : ""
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-400/30 text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

export default Section;
