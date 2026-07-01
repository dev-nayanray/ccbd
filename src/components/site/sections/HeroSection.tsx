"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Star, Users, Globe } from "lucide-react";
import Link from "next/link";
import { GradientText } from "../primitives";
import { AnimatedCounter } from "../motion";

// Lazy-load the 3D scene (client only) so it never blocks the critical path.
const HeroScene = dynamic(() => import("../HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

const trustItems = [
  { icon: Users, value: 9.3, suffix: "K+", decimals: 1, label: "Community" },
  { icon: Star, value: 40, suffix: "+", label: "Projects shipped" },
  { icon: Globe, value: 100, suffix: "%", label: "World-shipped" },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" />
        <div className="absolute left-1/2 top-[-10%] size-[680px] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]" />
        <div className="absolute bottom-[-15%] right-[-5%] size-[520px] rounded-full bg-cyan/15 blur-[120px]" />
        <div className="absolute left-[-10%] top-[40%] size-[420px] rounded-full bg-[#FF6B9D]/10 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#05060A_85%)]" />
      </div>

      {/* 3D scene — desktop only for performance */}
      <div className="pointer-events-none absolute inset-0 -z-[5] hidden md:block">
        <div className="absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet/30 via-cyan/10 to-transparent blur-[80px]" />
        {!reduceMotion && (
          <React.Suspense fallback={null}>
            <HeroScene reducedMotion={reduceMotion} />
          </React.Suspense>
        )}
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet/25 bg-violet/10 px-4 py-1.5 text-xs font-medium text-[#C3B8FF] backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#22C55E]" />
            </span>
            Available for new projects · Bangladesh-built, world-shipped
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-tight text-foreground"
          >
            We Build.
            <br />
            We Market.{" "}
            <GradientText as="span" className="inline-block">
              We Ship.
            </GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
          >
            A Bangladesh-based digital agency that blends{" "}
            <span className="font-medium text-foreground">software engineering</span> — WordPress,
            MERN, AI automation — with{" "}
            <span className="font-medium text-foreground">performance marketing</span>. We don&apos;t
            just build products; we ship things that convert.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          >
            <Link
              href="#contact"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-cyan px-7 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(108,92,231,0.7)] transition-all hover:shadow-[0_10px_50px_-8px_rgba(0,217,255,0.7)] hover:brightness-110"
            >
              <Sparkles className="size-4" />
              Start a Project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#work"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-violet/25 bg-white/5 px-7 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-violet/45 hover:bg-white/10"
            >
              <Play className="size-4 text-cyan" />
              See Our Work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-16 flex flex-col items-center gap-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Users className="size-4 text-violet" />
                9.3K+ community
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/40 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <Star className="size-4 fill-cyan text-cyan" />
                Top Rated Fiverr
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/40 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <Globe className="size-4 text-[#FF6B9D]" />
                Bangladesh-built, world-shipped
              </span>
            </div>

            <div className="grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-violet/15 bg-violet/5">
              {trustItems.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-1 bg-[#080B12]/80 px-4 py-6 backdrop-blur"
                >
                  <item.icon className="mb-1 size-4 text-cyan" />
                  <span className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    <AnimatedCounter
                      value={item.value}
                      suffix={item.suffix}
                      decimals={item.decimals ?? 0}
                    />
                  </span>
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-violet/30 p-1.5">
          <motion.span
            animate={reduceMotion ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="size-1.5 rounded-full bg-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
}
