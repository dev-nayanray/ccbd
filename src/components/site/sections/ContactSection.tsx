"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Facebook,
  MessageCircle,
  Github,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";
import {
  contactSchema,
  type ContactValues,
  projectTypes,
  budgetRanges,
} from "@/lib/content/validation";
import { socials, contactEmail } from "@/lib/content/data";
import { SectionHeading, SectionWrapper } from "../primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: undefined,
      budget: undefined,
      message: "",
      company: "",
    },
  });

  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = React.useState("");

  const projectType = watch("projectType");
  const budget = watch("budget");

  async function onSubmit(values: ContactValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
        setStatusMsg(data.message ?? "Thanks! We'll be in touch soon.");
        reset();
      } else {
        setStatus("error");
        setStatusMsg(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Network error — please check your connection and try again.");
    }
  }

  return (
    <SectionWrapper id="contact" className="bg-[#070910]">
      <SectionHeading
        eyebrow="Start a project"
        title={
          <>
            Let&apos;s build something <span className="text-gradient">that ships.</span>
          </>
        }
        description="Tell us what you're working on. We reply within one business day — no automated runaround."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Form */}
        <div className="rounded-3xl glass p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              {...register("company")}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" error={errors.name?.message} htmlFor="name">
                <Input
                  id="name"
                  placeholder="Nayan Ray"
                  className="h-12 rounded-xl border-violet/20 bg-white/[0.03] text-foreground placeholder:text-muted-foreground/50 focus-visible:border-violet/50"
                  {...register("name")}
                />
              </Field>
              <Field label="Email" error={errors.email?.message} htmlFor="email">
                <Input
                  id="email"
                  type="email"
                  placeholder="you@email.com"
                  className="h-12 rounded-xl border-violet/20 bg-white/[0.03] text-foreground placeholder:text-muted-foreground/50 focus-visible:border-violet/50"
                  {...register("email")}
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Project type" error={errors.projectType?.message}>
                <Select
                  value={projectType}
                  onValueChange={(v) => setValue("projectType", v as ContactValues["projectType"], { shouldValidate: true })}
                >
                  <SelectTrigger className="h-12 rounded-xl border-violet/20 bg-white/[0.03] text-foreground focus:ring-violet/40 data-[placeholder]:text-muted-foreground/50">
                    <SelectValue placeholder="Choose a type" />
                  </SelectTrigger>
                  <SelectContent className="border-violet/20 bg-[#0B0E17]">
                    {projectTypes.map((t) => (
                      <SelectItem key={t} value={t} className="focus:bg-violet/15">
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Budget range" error={errors.budget?.message}>
                <Select
                  value={budget}
                  onValueChange={(v) => setValue("budget", v as ContactValues["budget"], { shouldValidate: true })}
                >
                  <SelectTrigger className="h-12 rounded-xl border-violet/20 bg-white/[0.03] text-foreground focus:ring-violet/40 data-[placeholder]:text-muted-foreground/50">
                    <SelectValue placeholder="Select a range" />
                  </SelectTrigger>
                  <SelectContent className="border-violet/20 bg-[#0B0E17]">
                    {budgetRanges.map((b) => (
                      <SelectItem key={b} value={b} className="focus:bg-violet/15">
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field label="Project details" error={errors.message?.message} htmlFor="message">
              <Textarea
                id="message"
                rows={5}
                placeholder="Tell us about your project — goals, timeline, anything that helps us understand what you need."
                className="min-h-[140px] rounded-xl border-violet/20 bg-white/[0.03] text-foreground placeholder:text-muted-foreground/50 focus-visible:border-violet/50"
                {...register("message")}
              />
            </Field>

            {/* Status banner */}
            <AnimatePresence>
              {status !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm",
                    status === "success"
                      ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#86EFAC]"
                      : "border-[#FF5470]/30 bg-[#FF5470]/10 text-[#FCA5A5]"
                  )}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="size-4 shrink-0" />
                  ) : (
                    <AlertCircle className="size-4 shrink-0" />
                  )}
                  <span>{statusMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-cyan px-6 text-sm font-semibold text-white shadow-[0_10px_40px_-12px_rgba(108,92,231,0.7)] transition-all hover:brightness-110 disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  Send project brief
                </>
              )}
            </button>
            <p className="text-center text-xs text-muted-foreground">
              We&apos;ll reply within 1 business day. Your details stay private.
            </p>
          </form>
        </div>

        {/* Direct contact */}
        <div className="flex flex-col gap-5">
          <div className="rounded-3xl glass p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-foreground">Prefer to reach us directly?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We&apos;re active across these channels. Pick whatever&apos;s easiest for you.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <ContactRow
                icon={Mail}
                label="Email"
                value={contactEmail}
                href={`mailto:${contactEmail}`}
                accent="violet"
              />
              <ContactRow
                icon={MessageCircle}
                label="Messenger"
                value="Chat on Messenger"
                href={socials.messenger}
                accent="cyan"
              />
              <ContactRow
                icon={Facebook}
                label="Facebook"
                value="CodeCreativityBD"
                href={socials.facebook}
                accent="violet"
              />
              <ContactRow
                icon={Github}
                label="GitHub"
                value="See our code"
                href={socials.github}
                accent="cyan"
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-violet/20 bg-gradient-to-br from-violet/[0.12] to-cyan/[0.06] p-6 sm:p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-violet/30 blur-[60px]" />
            <div className="relative">
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
                <MapPin className="size-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">Based in Bangladesh</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Working with clients worldwide across time zones. Top-rated delivery on Fiverr,
                backed by a 9.3K+ dev community.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-[#22C55E] animate-pulse-glow" />
                Currently available for new projects
              </div>
            </div>
          </div>

          <div className="rounded-3xl glass p-6 sm:p-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="size-4 text-cyan" />
              Not sure where you fit?
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Tell us your idea in a sentence and we&apos;ll point you to the right service and
              tier — no pressure, no sales pitch.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium text-foreground/90">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-[#FCA5A5]">{error}</p>}
    </div>
  );
}

const accentRing = {
  violet: "border-violet/30 bg-violet/10 text-violet",
  cyan: "border-cyan/30 bg-cyan/10 text-cyan",
};

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  accent: "violet" | "cyan";
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3.5 rounded-xl border border-violet/15 bg-white/[0.02] p-3.5 transition-all hover:border-violet/35 hover:bg-white/[0.04]"
    >
      <span className={cn("flex size-10 items-center justify-center rounded-lg border", accentRing[accent])}>
        <Icon className="size-4.5" />
      </span>
      <div className="flex flex-1 flex-col">
        <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground/70">{label}</span>
        <span className="text-sm font-medium text-foreground">{value}</span>
      </div>
      <Send className="size-4 text-muted-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
    </a>
  );
}
