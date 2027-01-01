import { z } from "zod";

// Control characters have no place in these fields and can break logs and emails
const singleLine = (max: number) =>
  z
    .string()
    .max(max * 2)
    .transform((value) => value.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ").trim())
    .pipe(z.string().max(max, `Please keep this under ${max} characters.`));

const required = (max: number) => singleLine(max).pipe(z.string().min(1, "Please fill this in."));

export const contactSchema = z.object({
  name: required(100),
  email: required(254).pipe(z.email("Please enter a valid email.")),
  company: singleLine(120).default(""),
  phone: singleLine(30)
    .pipe(z.string().regex(/^[0-9+()\-. ]*$/, "Please enter a valid phone number."))
    .default(""),
  message: z
    .string()
    .max(5000)
    .transform((value) => value.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim())
    .pipe(z.string().min(1, "Please fill this in.").max(3000, "Please keep this under 3000 characters.")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const loginSchema = z.object({
  email: z.string().min(1).max(254),
  password: z.string().min(1).max(200),
});

export const messageIdSchema = z.uuid();
