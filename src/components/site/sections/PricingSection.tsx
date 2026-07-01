"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { pricingTiers, faqs } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const accentMap = {
  violet: { text: "text-violet", bg: "bg-violet/10", border: "border-violet/40", glow: "shadow-[0_18px_60px_-20px_rgba(108,92,231,0.55)]", btn: "from-violet to-cyan" },
  cyan: { text: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/40", glow: "shadow-[0_24px_70px_-18px_rgba(0,217,255,0.55)]", btn: "from-cyan to-violet" },
  magenta: { text: "text-[#FF6B9D]", bg: "bg-[#FF6B9D]/10", border: "border-[#FF6B9D]/40", glow: "shadow-[0_18px_60px_-20px_rgba(255,107,157,0.5)]", btn: "from-[#FF6B9D] to-violet" },
};

export function PricingSection() {
  return (
    <SectionWrapper id="pricing" className="bg-[#070910]">
      <SectionHeading
        eyebrow="Packages"
        title={
          <>
            Clear pricing. <span className="text-gradient">No surprises.</span>
          </>
        }
        description="Fiverr-style clarity on what's included. Pick a tier or talk to us about a custom scope."
      />

      {/* Tier cards */}
      <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-7">
        {pricingTiers.map((tier, i) => {
          const a = accentMap[tier.accent];
          return (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-3xl glass p-7 transition-all",
                tier.highlighted && cn("border-cyan/50", a.glow, "lg:-translate-y-3 lg:scale-[1.02]"),
                !tier.highlighted && "hover:border-violet/40"
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet to-cyan px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                  <Star className="size-3 fill-white" />
                  Most popular
                </span>
              )}

              <div className="mb-5">
                <h3 className="font-display text-xl font-bold text-foreground">{tier.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-foreground">{tier.price}</span>
                <span className="text-sm text-muted-foreground">/ {tier.cadence}</span>
              </div>

              <Link
                href="#contact"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r px-5 text-sm font-semibold text-white transition-all hover:brightness-110",
                  a.btn
                )}
              >
                <Sparkles className="size-4" />
                {tier.cta}
                <ArrowRight className="size-4" />
              </Link>

              <div className="my-6 h-px bg-violet/10" />

              <ul className="flex flex-col gap-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className={cn("mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full", a.bg, a.text)}>
                      <Check className="size-3" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Feature comparison */}
      <div className="mt-16 overflow-hidden rounded-2xl border border-violet/15">
        <div className="grid grid-cols-4 bg-violet/[0.06] text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <div className="p-4 sm:p-5">What you get</div>
          {pricingTiers.map((t) => (
            <div key={t.name} className="p-4 text-center sm:p-5">
              <span className={cn(t.highlighted ? "text-cyan" : "text-foreground/80")}>{t.name}</span>
            </div>
          ))}
        </div>
        {comparisonRows.map((row, ri) => (
          <div
            key={row.label}
            className={cn(
              "grid grid-cols-4 border-t border-violet/10 text-sm",
              ri % 2 === 1 && "bg-white/[0.015]"
            )}
          >
            <div className="p-4 text-muted-foreground sm:p-5">{row.label}</div>
            {row.values.map((v, i) => (
              <div key={i} className="flex items-center justify-center p-4 sm:p-5">
                {v === true ? (
                  <Check className="size-4 text-cyan" />
                ) : v === false ? (
                  <span className="text-muted-foreground/40">—</span>
                ) : (
                  <span className="text-center text-xs text-muted-foreground">{v}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mx-auto mt-20 max-w-3xl">
        <SectionHeading
          eyebrow="Good questions"
          title="Answers before you ask."
        />
        <Accordion type="single" collapsible className="mt-8 flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              value={`item-${i}`}
              className="rounded-2xl border border-violet/15 bg-white/[0.02] px-5 data-[state=open]:border-violet/35"
            >
              <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  );
}

const comparisonRows: { label: string; values: (boolean | string)[] }[] = [
  { label: "Custom design", values: [true, true, true] },
  { label: "Mobile-first build", values: [true, true, true] },
  { label: "SEO setup", values: ["Basic", "Full", "Full + strategy"] },
  { label: "API integrations", values: [false, true, true] },
  { label: "AI automation", values: [false, true, true] },
  { label: "Analytics & attribution", values: [false, true, true] },
  { label: "Post-launch support", values: ["—", "30 days", "SLA"] },
  { label: "Revisions", values: ["2 rounds", "3 rounds", "Custom"] },
  { label: "Delivery", values: ["2 weeks", "4–6 weeks", "Scoped"] },
];
