"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { stats, processSteps } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import { AnimatedCounter } from "../motion";

export function StatsProcessSection() {
  return (
    <SectionWrapper id="process" className="bg-[#070910]">
      {/* Stats strip */}
      <div className="relative overflow-hidden rounded-3xl border border-violet/15 bg-gradient-to-br from-violet/[0.08] via-transparent to-cyan/[0.06] p-8 sm:p-12">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-violet/20 blur-[100px]" />
        <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <span className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <AnimatedCounter
                  value={s.value}
                  suffix={s.suffix}
                  prefix={s.prefix}
                  decimals={s.decimals ?? 0}
                />
              </span>
              <span className="mt-2 text-sm text-muted-foreground">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process timeline */}
      <div className="mt-20 lg:mt-24">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A process that <span className="text-gradient">ends in shipped.</span>
            </>
          }
          description="Four phases, no fluff. Every project moves through the same proven path — from first conversation to a product that grows."
        />

        <div className="relative mt-14">
          {/* connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-[2.25rem] hidden h-px bg-gradient-to-r from-violet/0 via-violet/40 to-cyan/0 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-[2.25rem] hidden h-px origin-left bg-gradient-to-r from-violet via-cyan to-[#FF6B9D] lg:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative flex flex-col items-start"
              >
                {/* node */}
                <div className="relative z-10 mb-5 flex size-[4.5rem] items-center justify-center rounded-2xl border border-violet/30 bg-[#0B0E17] backdrop-blur">
                  <step.icon className="size-7 text-cyan" />
                  <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan font-mono text-[10px] font-bold text-white">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
