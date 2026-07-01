"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import { cn } from "@/lib/utils";

const accentMap = {
  violet: { text: "text-violet", bg: "bg-violet/10", border: "border-violet/30" },
  cyan: { text: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/30" },
  magenta: { text: "text-[#FF6B9D]", bg: "bg-[#FF6B9D]/10", border: "border-[#FF6B9D]/30" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogSection() {
  return (
    <SectionWrapper id="blog">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="From the engine"
          title={
            <>
              Latest from <span className="text-gradient">the newsroom.</span>
            </>
          }
          description="The same content engine that built our 9.3K+ community — tech news, coding, and AI tools."
        />
        <a
          href="#contact"
          className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-violet/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-violet/45 hover:bg-white/10 sm:inline-flex"
        >
          Read more
          <ArrowUpRight className="size-4" />
        </a>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {blogPosts.map((post, i) => {
          const a = accentMap[post.accent];
          return (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl glass transition-all hover:border-violet/40 hover:shadow-[0_18px_60px_-20px_rgba(108,92,231,0.45)]"
            >
              {/* Visual header */}
              <div className="relative h-40 overflow-hidden border-b border-violet/10">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br",
                    post.accent === "violet" && "from-violet/25 to-transparent",
                    post.accent === "cyan" && "from-cyan/25 to-transparent",
                    post.accent === "magenta" && "from-[#FF6B9D]/25 to-transparent"
                  )}
                />
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <span
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur",
                      a.bg,
                      a.border,
                      a.text
                    )}
                  >
                    {post.category}
                  </span>
                </div>
                <ArrowUpRight className="absolute right-4 top-4 size-5 text-foreground/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{formatDate(post.date)}</span>
                  <span className="size-1 rounded-full bg-muted-foreground/40" />
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-gradient">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <span className={cn("mt-5 inline-flex items-center gap-1.5 text-sm font-semibold", a.text)}>
                  Read article
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
