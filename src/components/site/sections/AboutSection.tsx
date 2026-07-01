"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Ship, Megaphone, Globe2, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading, SectionWrapper, GradientText } from "../primitives";

const values = [
  {
    icon: Ship,
    title: "Ship production-ready, not prototypes",
    text: "Everything we deliver is built to run in production — with performance budgets, SEO, and analytics from day one.",
  },
  {
    icon: Megaphone,
    title: "Marketing built into the build",
    text: "We don't hand you a product and wish you luck. The funnel, attribution, and growth loops ship with it.",
  },
  {
    icon: Globe2,
    title: "Bangladesh talent, global standard",
    text: "Top-rated Fiverr delivery, world-class code. Geography is an advantage, never an excuse.",
  },
  {
    icon: Sparkles,
    title: "Community is the moat",
    text: "Our 9.3K+ community isn't a vanity metric — it's a feedback engine that makes everything we ship better.",
  },
];

const skills = [
  "WordPress",
  "MERN",
  "Laravel",
  "Next.js",
  "AI Automation",
  "CPA Systems",
  "SEO",
  "PHP",
  "React",
  "Node.js",
];

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Left — founder story */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="The story"
            title={
              <>
                From a freelancer in Bangladesh <br />
                to a <GradientText>shipping agency.</GradientText>
              </>
            }
          />
          <div className="mt-7 flex flex-col gap-5 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              CodeCreativityBD began as a content engine — tech news, creative coding ideas, and
              smart digital updates from Bangladesh. It grew into a 9.3K+ community, and along the
              way the community kept asking the same question:{" "}
              <span className="font-medium text-foreground">
                &ldquo;Can you build this for us?&rdquo;
              </span>
            </p>
            <p>
              The answer became an agency. Founded by{" "}
              <span className="font-medium text-foreground">Nayan Ray</span> — a Full-Stack Developer
              & Affiliate Marketing Engineer behind the parent dev brand{" "}
              <span className="font-medium text-foreground">goDevs</span> — CodeCreativityBD blends
              the engineering depth of a builder with the growth instinct of a marketer. WordPress
              plugins shipped to WordPress.org, MERN apps in production, AI newsrooms running daily,
              and CPA platforms built to convert.
            </p>
            <p>
              We&apos;re not interested in prototypes that look good in a demo and break in
              production. We build things that ship — and then we market what we ship. That&apos;s
              the whole point.
            </p>
          </div>

          {/* Skills */}
          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
              What we build with
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-violet/20 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-foreground/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_-12px_rgba(108,92,231,0.7)] transition-all hover:brightness-110"
          >
            Work with us
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Right — values grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl glass p-5 transition-all hover:border-violet/40 hover:bg-violet/[0.04]"
            >
              <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
                <v.icon className="size-5" />
              </div>
              <h3 className="font-display text-base font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
