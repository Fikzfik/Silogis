import { z } from "zod";

export const LoginRequestSchema = z.object({
  nipnik: z.string().min(3, { message: "NIP / NIK minimal 3 karakter" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
});

export type LoginRequestDto = z.infer<typeof LoginRequestSchema>;
