"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import { cn } from "@/lib/utils";

const accentMap = {
  violet: { text: "text-violet", bg: "bg-violet/10", border: "border-violet/40", dot: "bg-violet" },
  cyan: { text: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/40", dot: "bg-cyan" },
  magenta: {
    text: "text-[#FF6B9D]",
    bg: "bg-[#FF6B9D]/10",
    border: "border-[#FF6B9D]/40",
    dot: "bg-[#FF6B9D]",
  },
};

export function TestimonialsSection() {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const active = testimonials[index];

  return (
    <SectionWrapper id="testimonials">
      <SectionHeading
        eyebrow="In their words"
        title={
          <>
            What clients <span className="text-gradient">actually say.</span>
          </>
        }
        description="No fabricated star ratings — just real feedback from people we've shipped for."
      />

      <div
        className="relative mx-auto mt-14 max-w-3xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative rounded-3xl glass p-8 sm:p-12"
          >
            <Quote className="absolute right-8 top-8 size-12 text-violet/15" />
            <div className="flex flex-col gap-6">
              <p className="font-display text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                &ldquo;{active.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full border font-display text-sm font-bold",
                    accentMap[active.accent].bg,
                    accentMap[active.accent].border,
                    accentMap[active.accent].text
                  )}
                >
                  {active.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{active.name}</p>
                  <p className="text-sm text-muted-foreground">{active.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index
                  ? cn("w-8", accentMap[t.accent].dot)
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
