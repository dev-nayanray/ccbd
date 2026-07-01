"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";
import Link from "next/link";
import { socials } from "@/lib/content/data";
import { GradientText } from "../primitives";

export function FinalCTA() {
  return (
    <section className="relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-violet/25 px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          {/* gradient bg */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet/25 via-[#0B0E17] to-cyan/20" />
          <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
          <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-violet/30 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 size-72 rounded-full bg-cyan/25 blur-[90px]" />

          <span className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-4 py-1.5 text-xs font-medium text-[#C3B8FF] backdrop-blur">
            <Sparkles className="size-3.5" />
            Ready when you are
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-foreground">
            Let&apos;s build something <GradientText>that ships.</GradientText>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Whether it&apos;s a WordPress plugin, a MERN app, an AI newsroom, or a CPA platform —
            we&apos;ll take it from idea to production.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="#contact"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-cyan px-7 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(108,92,231,0.7)] transition-all hover:shadow-[0_10px_50px_-8px_rgba(0,217,255,0.7)] hover:brightness-110"
            >
              <Sparkles className="size-4" />
              Start a Project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={socials.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-violet/30 bg-white/5 px-7 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-violet/50 hover:bg-white/10"
            >
              <MessageCircle className="size-4 text-cyan" />
              Message us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
