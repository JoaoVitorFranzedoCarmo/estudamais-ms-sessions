import { z } from "zod";

export const createSessionSchema = z.object({
  userId: z.string().min(1, "userId obrigatorio"),
  theme: z.string().min(1, "theme obrigatorio"),
  durationMinutes: z.number().positive("durationMinutes deve ser positivo"),
  score: z.number().min(0).max(10).nullable().optional()
});

export const updateSessionSchema = z.object({
  theme: z.string().min(1).optional(),
  durationMinutes: z.number().positive().optional(),
  score: z.number().min(0).max(10).nullable().optional()
});

export const listSessionsQuerySchema = z.object({
  userId: z.string().min(1, "userId obrigatorio")
});

export type CreateSessionDTO = z.infer<typeof createSessionSchema>;
export type UpdateSessionDTO = z.infer<typeof updateSessionSchema>;
