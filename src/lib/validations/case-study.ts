import { z } from "zod";

export const CASE_CATEGORIES = [
  "SaaS Platforms",
  "FinTech & Commerce",
  "Enterprise Systems",
  "AI & Automation",
] as const;

export const metricSchema = z.object({
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().min(1).max(40),
});

export const caseStudySchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Slug is too short.")
    .max(80, "Slug is too long.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug can only contain lowercase letters, numbers and hyphens."
    ),
  title: z.string().trim().min(3).max(150),
  clientSector: z.string().trim().min(2).max(100),
  category: z.enum(CASE_CATEGORIES, {
    message: "Please select a valid category.",
  }),
  timeline: z.string().trim().min(2).max(60),
  role: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(20).max(500),
  challenge: z.string().trim().min(20).max(3000),
  architecture: z.string().trim().min(20).max(3000),
  deliverables: z.array(z.string().trim().min(1).max(200)).min(1).max(12),
  techStack: z.array(z.string().trim().min(1).max(40)).min(1).max(20),
  metrics: z.array(metricSchema).min(1).max(6),
  featured: z.boolean().default(false),
});

export type CaseStudyInput = z.infer<typeof caseStudySchema>;
export type CaseMetric = z.infer<typeof metricSchema>;