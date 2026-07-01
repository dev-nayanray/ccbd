"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { navLinks } from "@/lib/content/data";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();

  React.useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 24));
  }, [scrollY]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-violet/15 bg-[#05060A]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Link href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan shadow-[0_0_20px_-4px_rgba(108,92,231,0.7)]">
            <span className="font-display text-sm font-bold text-white">C</span>
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/20" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-foreground">
              CodeCreativity<span className="text-gradient">BD</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              by goDevs
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#work"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            See Our Work
          </Link>
          <Button
            asChild
            className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-violet to-cyan px-5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(108,92,231,0.6)] transition-all hover:shadow-[0_8px_40px_-6px_rgba(0,217,255,0.6)]"
          >
            <Link href="#contact">
              <Sparkles className="size-4" />
              Start a Project
            </Link>
          </Button>
        </div>

        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              aria-label="Open menu"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-violet/20 bg-white/5 text-foreground lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[88vw] max-w-sm border-violet/20 bg-[#0B0E17] p-0"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-violet/15 px-6 py-5">
                <span className="font-display text-base font-bold text-foreground">
                  CodeCreativity<span className="text-gradient">BD</span>
                </span>
                <SheetClose asChild>
                  <button
                    aria-label="Close menu"
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-violet/20 text-foreground"
                  >
                    <X className="size-5" />
                  </button>
                </SheetClose>
              </div>
              <div className="flex flex-col gap-1 px-4 py-6">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-xl px-4 py-3.5 text-base font-medium text-muted-foreground transition-colors hover:bg-violet/10 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              <div className="mt-auto border-t border-violet/15 p-6">
                <Button
                  asChild
                  className="w-full rounded-xl bg-gradient-to-r from-violet to-cyan px-5 py-6 text-sm font-semibold text-white"
                >
                  <SheetClose asChild>
                    <Link href="#contact">
                      <Sparkles className="size-4" />
                      Start a Project
                    </Link>
                  </SheetClose>
                </Button>
                <p className="mt-4 text-center text-xs text-muted-foreground">
                  9.3K+ community · Top Rated · Bangladesh-built
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
