import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(20)
    .optional()
    .or(z.literal("")),
  interest: z.enum(["gym-access", "personal-coaching", "boxing-circuit", "question"], {
    error: "Choose what you're interested in.",
  }),
  message: z.string().trim().min(10, "Tell us a bit more (at least 10 characters).").max(1000),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
