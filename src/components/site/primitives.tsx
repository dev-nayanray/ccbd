"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * GlassCard — glassmorphism panel with subtle violet border glow on hover.
 */
export function GlassCard({
  className,
  children,
  glow = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl glass overflow-hidden transition-all duration-300",
        "hover:border-violet/40 hover:shadow-[0_0_0_1px_rgba(108,92,231,0.25),0_18px_60px_-20px_rgba(108,92,231,0.45)]",
        glow && "glow-violet",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * GradientText — diagonal violet→cyan gradient text.
 */
export function GradientText({
  children,
  className,
  variant = "violet-cyan",
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "violet-cyan" | "violet-magenta";
  as?: React.ElementType;
}) {
  return (
    <Tag
      className={cn(
        variant === "violet-cyan" ? "text-gradient" : "text-gradient-magenta",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * SectionHeading — eyebrow + title + optional description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C3B8FF]">
          <span className="size-1.5 rounded-full bg-cyan animate-pulse-glow" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * SectionWrapper — consistent vertical padding + max width container.
 */
export function SectionWrapper({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("relative w-full px-5 py-20 sm:px-8 sm:py-28 lg:py-32", className)}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}
