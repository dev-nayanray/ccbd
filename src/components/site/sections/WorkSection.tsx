"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Target, Lightbulb, Layers, TrendingUp } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const categories = ["All", "Web Dev", "AI Automation", "Marketing", "WordPress"] as const;
type Category = (typeof categories)[number];

const accentMap = {
  violet: { text: "text-violet", bg: "bg-violet/10", border: "border-violet/30", dot: "bg-violet" },
  cyan: { text: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/30", dot: "bg-cyan" },
  magenta: {
    text: "text-[#FF6B9D]",
    bg: "bg-[#FF6B9D]/10",
    border: "border-[#FF6B9D]/30",
    dot: "bg-[#FF6B9D]",
  },
};

export function WorkSection() {
  const [active, setActive] = React.useState<Category>("All");
  const [selected, setSelected] = React.useState<CaseStudy | null>(null);

  const filtered = React.useMemo(
    () => (active === "All" ? caseStudies : caseStudies.filter((c) => c.category === active)),
    [active]
  );

  return (
    <SectionWrapper id="work" className="bg-[#070910]">
      <SectionHeading
        eyebrow="Selected work"
        title={
          <>
            Things we&apos;ve <span className="text-gradient">built & shipped.</span>
          </>
        }
        description="From WordPress.org plugins to CPA network platforms and AI newsrooms — real systems, in production."
      />

      {/* Filters */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 lg:mt-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all",
              active === cat
                ? "border-violet/50 bg-violet/15 text-foreground"
                : "border-violet/15 bg-white/[0.02] text-muted-foreground hover:border-violet/30 hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((cs, i) => {
            const a = accentMap[cs.accent];
            return (
              <motion.button
                layout
                key={cs.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                onClick={() => setSelected(cs)}
                className="group relative flex flex-col overflow-hidden rounded-2xl glass text-left transition-all hover:border-violet/40 hover:shadow-[0_18px_60px_-20px_rgba(108,92,231,0.5)]"
              >
                {/* Visual top */}
                <div className="relative h-40 overflow-hidden border-b border-violet/10">
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-90",
                      cs.accent === "violet" && "from-violet/25 to-transparent",
                      cs.accent === "cyan" && "from-cyan/25 to-transparent",
                      cs.accent === "magenta" && "from-[#FF6B9D]/25 to-transparent"
                    )}
                  />
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  {/* Floating mock frame */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div
                        className={cn(
                          "absolute -inset-6 rounded-full blur-2xl",
                          a.bg
                        )}
                      />
                      <div className="relative flex size-20 items-center justify-center rounded-2xl border border-white/10 bg-[#0B0E17]/80 backdrop-blur">
                        <span className={cn("font-display text-2xl font-bold", a.text)}>
                          {cs.title.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Category chip */}
                  <span
                    className={cn(
                      "absolute left-4 top-4 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur",
                      a.bg,
                      a.border,
                      a.text
                    )}
                  >
                    {cs.category}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-foreground">{cs.title}</h3>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{cs.tagline}</p>

                  {/* Metric */}
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-violet/10 bg-white/[0.02] px-3.5 py-3">
                    <span className={cn("size-2 rounded-full", a.dot)} />
                    <div className="flex items-baseline gap-1.5">
                      <span className={cn("font-display text-base font-bold", a.text)}>
                        {cs.metric.value}
                      </span>
                      <span className="text-xs text-muted-foreground">{cs.metric.label}</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl gap-0 overflow-hidden border-violet/20 bg-[#0B0E17] p-0 sm:rounded-2xl">
          {selected && <CaseStudyDetail cs={selected} />}
        </DialogContent>
      </Dialog>
    </SectionWrapper>
  );
}

function CaseStudyDetail({ cs }: { cs: CaseStudy }) {
  const a = accentMap[cs.accent];
  return (
    <div>
      {/* Header band */}
      <div className="relative h-32 overflow-hidden border-b border-violet/15">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            cs.accent === "violet" && "from-violet/30 to-transparent",
            cs.accent === "cyan" && "from-cyan/30 to-transparent",
            cs.accent === "magenta" && "from-[#FF6B9D]/30 to-transparent"
          )}
        />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative flex h-full items-end gap-4 p-6">
          <div className={cn("flex size-14 items-center justify-center rounded-xl border", a.bg, a.border)}>
            <span className={cn("font-display text-2xl font-bold", a.text)}>
              {cs.title.charAt(0)}
            </span>
          </div>
          <div>
            <span
              className={cn(
                "inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                a.bg,
                a.border,
                a.text
              )}
            >
              {cs.category}
            </span>
            <DialogTitle className="mt-1 font-display text-2xl font-bold text-foreground">
              {cs.title}
            </DialogTitle>
          </div>
        </div>
      </div>

      <div className="max-h-[55vh] overflow-y-auto p-6">
        <DialogDescription className="sr-only">Case study details for {cs.title}</DialogDescription>
        <div className="flex flex-col gap-6">
          <DetailBlock icon={Target} label="Problem" text={cs.problem} accent={a.text} />
          <DetailBlock icon={Lightbulb} label="Approach" text={cs.approach} accent={a.text} />
          <DetailBlock icon={TrendingUp} label="Result" text={cs.result} accent={a.text} />

          <div>
            <p className={cn("mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]", a.text)}>
              <Layers className="size-3.5" />
              Stack used
            </p>
            <div className="flex flex-wrap gap-2">
              {cs.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-violet/20 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-foreground/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className={cn("flex items-center justify-between rounded-xl border p-4", a.border, a.bg)}>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Key result</p>
              <p className={cn("font-display text-2xl font-bold", a.text)}>{cs.metric.value}</p>
            </div>
            <p className="text-sm text-muted-foreground">{cs.metric.label}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailBlock({
  icon: Icon,
  label,
  text,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  text: string;
  accent: string;
}) {
  return (
    <div>
      <p className={cn("mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]", accent)}>
        <Icon className="size-3.5" />
        {label}
      </p>
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
