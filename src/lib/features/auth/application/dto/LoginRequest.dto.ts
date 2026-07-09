import { z } from "zod";

export const LoginRequestSchema = z.object({
  username: z.string().min(1, { message: "Username wajib diisi" }),
  password: z.string().min(1, { message: "Password wajib diisi" }),
  captcha_id: z.string().min(1, { message: "Captcha ID wajib diisi" }),
  captcha_answer: z.string().min(1, { message: "Jawaban captcha wajib diisi" }),
});

export type LoginRequestDto = z.infer<typeof LoginRequestSchema>;
