import { z } from "zod";

export const projectTypeOptions = [
  "Business Website",
  "Landing Page",
  "E-Commerce",
  "Corporate Website",
  "Portfolio Website",
  "Custom Web Application",
  "Not sure yet",
] as const;

export const budgetOptions = [
  "Starter range",
  "Professional range",
  "Premium range",
  "Not sure yet",
] as const;

export const packageInterestOptions = [
  "",
  "starter",
  "professional",
  "premium",
  "custom",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80),
  email: z.email("Enter a valid email address."),
  company: z.string().trim().max(120),
  projectType: z.enum(projectTypeOptions, { error: "Select a project type." }),
  budget: z.enum(budgetOptions, { error: "Select a budget range." }),
  message: z
    .string()
    .trim()
    .min(20, "Add a few sentences about the project — at least 20 characters.")
    .max(4000),
  packageInterest: z.enum(packageInterestOptions).optional(),
  faxNumber: z.string().max(0, "Unable to send this message.").optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function fieldErrorsFrom(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
