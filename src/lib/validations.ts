import { z } from "zod/v4";

export const loginSchema = z.object({
  email: z.email("Syötä kelvollinen sähköpostiosoite"),
  password: z.string().min(1, "Salasana vaaditaan"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Nimi on liian lyhyt"),
    email: z.email("Syötä kelvollinen sähköpostiosoite"),
    password: z.string().min(8, "Salasanan on oltava vähintään 8 merkkiä"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Salasanat eivät täsmää",
    path: ["confirmPassword"],
  });

export const announcementSchema = z.object({
  title: z.string().min(1, "Otsikko vaaditaan").max(200, "Otsikko on liian pitkä"),
  content: z.string().min(1, "Sisältö vaaditaan").max(5000, "Sisältö on liian pitkä"),
  emoji: z.string().max(2).optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type AnnouncementInput = z.infer<typeof announcementSchema>;
