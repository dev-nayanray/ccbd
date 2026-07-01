import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Please tell us your name (at least 2 characters).")
    .max(80, "That name is a bit too long."),
  email: z.string().email("Please enter a valid email address."),
  projectType: z.enum(["Web Dev", "AI Automation", "Marketing", "Other"], {
    errorMap: () => ({ message: "Please choose a project type." }),
  }),
  budget: z
    .enum(["< $500", "$500 – $2K", "$2K – $5K", "$5K+", "Let's discuss"], {
      errorMap: () => ({ message: "Please select a budget range." }),
    }),
  message: z
    .string()
    .min(20, "Tell us a little more about your project (at least 20 characters).")
    .max(2000, "That message is too long — please keep it under 2000 characters."),
  // Honeypot — must stay empty
  company: z.string().max(0, "Spam detected.").optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const projectTypes = ["Web Dev", "AI Automation", "Marketing", "Other"] as const;
export const budgetRanges = ["< $500", "$500 – $2K", "$2K – $5K", "$5K+", "Let's discuss"] as const;
