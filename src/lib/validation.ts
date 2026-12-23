import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Nama minimal 2 karakter.')
    .max(80, 'Nama maksimal 80 karakter.'),
  email: z
    .string()
    .trim()
    .email('Format email tidak valid.')
    .max(120, 'Email terlalu panjang.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subjek minimal 3 karakter.')
    .max(120, 'Subjek maksimal 120 karakter.'),
  message: z
    .string()
    .trim()
    .min(10, 'Pesan minimal 10 karakter agar konteksnya jelas.')
    .max(2000, 'Pesan maksimal 2.000 karakter.'),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export interface ContactValidationResult {
  success: boolean;
  data?: ContactFormInput;
  fieldErrors: Partial<Record<keyof ContactFormInput, string>>;
}

export function validateContactForm(raw: ContactFormInput): ContactValidationResult {
  const parsed = contactFormSchema.safeParse(raw);
  if (parsed.success) {
    return { success: true, data: parsed.data, fieldErrors: {} };
  }

  const fieldErrors: Partial<Record<keyof ContactFormInput, string>> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as keyof ContactFormInput | undefined;
    if (key && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return { success: false, fieldErrors };
}
