"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import { TiltCard } from "../motion";
import { cn } from "@/lib/utils";

const accentMap = {
  violet: {
    text: "text-violet",
    bg: "bg-violet/10",
    border: "border-violet/30",
    glow: "group-hover:shadow-[0_18px_60px_-20px_rgba(108,92,231,0.55)]",
    chip: "text-[#C3B8FF] bg-violet/10 border-violet/30",
  },
  cyan: {
    text: "text-cyan",
    bg: "bg-cyan/10",
    border: "border-cyan/30",
    glow: "group-hover:shadow-[0_18px_60px_-20px_rgba(0,217,255,0.5)]",
    chip: "text-[#9BE8FF] bg-cyan/10 border-cyan/30",
  },
  magenta: {
    text: "text-[#FF6B9D]",
    bg: "bg-[#FF6B9D]/10",
    border: "border-[#FF6B9D]/30",
    glow: "group-hover:shadow-[0_18px_60px_-20px_rgba(255,107,157,0.5)]",
    chip: "text-[#FFB3CD] bg-[#FF6B9D]/10 border-[#FF6B9D]/30",
  },
};

export function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Four pillars. <span className="text-gradient">One shipping engine.</span>
          </>
        }
        description="We're not a generic 'we build websites' shop. Each pillar connects — we build, automate, market, and grow an audience around what we ship."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {services.map((service, i) => {
          const a = accentMap[service.accent];
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <TiltCard
                className={cn(
                  "group h-full rounded-2xl glass transition-all duration-300 hover:border-violet/40",
                  a.glow
                )}
              >
                <div className="flex h-full flex-col p-6">
                  {/* Icon */}
                  <div
                    className={cn(
                      "mb-5 inline-flex size-12 items-center justify-center rounded-xl border",
                      a.bg,
                      a.border,
                      a.text
                    )}
                  >
                    <service.icon className="size-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {service.name}
                  </h3>
                  <p className={cn("mt-1 text-sm font-medium", a.text)}>{service.tagline}</p>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {service.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <Check className={cn("mt-0.5 size-3.5 shrink-0", a.text)} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Ideal client + link */}
                  <div className="mt-6 border-t border-violet/10 pt-4">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground/70">
                      Ideal for
                    </p>
                    <p className="mt-1 text-xs text-foreground/80">{service.ideal}</p>
                  </div>

                  <Link
                    href="#contact"
                    className={cn(
                      "mt-5 inline-flex items-center gap-1 text-sm font-semibold transition-colors",
                      a.text,
                      "hover:opacity-80"
                    )}
                  >
                    Explore this
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
