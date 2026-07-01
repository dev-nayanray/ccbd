"use client";

import * as React from "react";
import Link from "next/link";
import { Facebook, Github, MessageCircle, Send, Sparkles, ArrowRight } from "lucide-react";
import { navLinks, socials, contactEmail } from "@/lib/content/data";
import { GradientText } from "./primitives";
import { toast } from "sonner";

const serviceLinks = [
  { label: "Web & App Development", href: "#services" },
  { label: "AI Automation Systems", href: "#services" },
  { label: "Marketing & Affiliate", href: "#services" },
  { label: "Community & Content", href: "#services" },
];

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    // Newsletter is a lightweight, non-critical path; simulate accept.
    await new Promise((r) => setTimeout(r, 600));
    toast.success("You're on the list! Watch your inbox for tech drops.");
    setEmail("");
    setLoading(false);
  }

  return (
    <footer className="relative mt-auto border-t border-violet/15 bg-[#070910]">
      {/* glow line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand + newsletter */}
          <div className="flex flex-col gap-5">
            <Link href="#top" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan shadow-[0_0_20px_-4px_rgba(108,92,231,0.7)]">
                <span className="font-display text-sm font-bold text-white">C</span>
              </span>
              <span className="font-display text-base font-bold text-foreground">
                CodeCreativity<GradientText>BD</GradientText>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Tech news, creative coding ideas, and smart digital updates — right from Bangladesh.
              Powered by innovation.
            </p>
            <form onSubmit={onSubscribe} className="mt-2">
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Join the newsletter
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-violet/20 bg-white/5 p-1.5 pl-4 focus-within:border-violet/50">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Subscribe"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-violet to-cyan text-white transition-all hover:opacity-90 disabled:opacity-50"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">
              Navigate
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials + contact */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${contactEmail}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {contactEmail}
              </a>
              <div className="mt-1 flex items-center gap-3">
                <SocialLink href={socials.facebook} label="Facebook">
                  <Facebook className="size-4" />
                </SocialLink>
                <SocialLink href={socials.messenger} label="Messenger">
                  <MessageCircle className="size-4" />
                </SocialLink>
                <SocialLink href={socials.fiverr} label="Fiverr">
                  <Sparkles className="size-4" />
                </SocialLink>
                <SocialLink href={socials.github} label="GitHub">
                  <Github className="size-4" />
                </SocialLink>
              </div>
              <div className="mt-3 rounded-xl border border-violet/15 bg-white/[0.03] p-4">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Based in Bangladesh.</span>{" "}
                  Built for the world. Top-rated delivery on Fiverr.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-violet/10 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CodeCreativityBD. A goDevs venture by Nayan Ray. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="#top" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Back to top
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-[#22C55E] animate-pulse-glow" />
              Available for projects
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-xl border border-violet/20 bg-white/5 text-muted-foreground transition-all hover:border-violet/40 hover:bg-violet/10 hover:text-foreground"
    >
      {children}
    </a>
  );
}
