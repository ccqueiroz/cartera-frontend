import { z } from 'zod';

export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, { error: 'Informe o e-mail.', abort: true })
      .pipe(z.email({ error: 'E-mail inválido.' })),
    password: z.string().min(1, { error: 'Informe a senha.' }),
  })
  .strict();

export type LoginInput = z.infer<typeof loginSchema>;
