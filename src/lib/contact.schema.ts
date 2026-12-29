import { z } from "zod";

import { SERVICE_TITLES } from "./site";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  serviceInterest: z
    .string()
    .refine((value) => SERVICE_TITLES.includes(value), "Please choose a service."),
  projectDetails: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project.")
    .max(4000),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
