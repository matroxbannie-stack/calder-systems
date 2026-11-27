import { z } from "zod";

export const ENGAGEMENT_TYPES = [
  "Fixed-Scope Product Delivery",
  "Dedicated CEO-Led Engineering Retainer",
  "Not sure yet",
] as const;

export const BUDGET_RANGES = [
  "Under $25k",
  "$25k - $60k",
  "$60k - $150k",
  "$150k+",
  "To be discussed",
] as const;

export const TIMELINES = [
  "As soon as possible",
  "1 - 3 months",
  "3 - 6 months",
  "6+ months",
  "Flexible",
] as const;

export const INQUIRY_STATUSES = [
  "NEW",
  "REVIEWING",
  "DISCOVERY_SCHEDULED",
  "PROPOSAL_SENT",
  "ARCHIVED",
] as const;

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  workEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid work email.")
    .max(150, "Email is too long."),
  organization: z
    .string()
    .trim()
    .min(2, "Please enter your organization.")
    .max(150, "Organization name is too long."),
  engagementType: z.enum(ENGAGEMENT_TYPES, {
    message: "Please select an engagement model.",
  }),
  budgetRange: z.enum(BUDGET_RANGES, {
    message: "Please select a budget tier.",
  }),
  timeline: z.enum(TIMELINES, {
    message: "Please select a target timeline.",
  }),
  projectBrief: z
    .string()
    .trim()
    .min(40, "Please describe your project in at least 40 characters.")
    .max(5000, "Brief is too long (max 5000 characters)."),
  requiresNda: z.boolean(),
});

export const inquiryStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(INQUIRY_STATUSES),
});

export type InquiryInput = z.infer<typeof inquirySchema>;