import { z } from "zod";

export const LoginSchema = z.object({
    email: z.email({error: "Неверный формат Email"})
        .min(5, { error: "Email слишком короткий" })
        .max(50, { error: "Email слишком длинный" }),
    password: z.string()
        .min(6, { error: "Пароль должен быть не менее 6 символов" })
        .max(32, { error: "Пароль слишком длинный" }),
});

export type LoginDto = z.infer<typeof LoginSchema>;

export const RegisterSchema = z.object({
    email: z.email({ error: "Неверный формат Email" })
        .min(5, { error: "Email слишком короткий" })
        .max(50, { error: "Email слишком длинный" }),
    password: z.string()
        .min(6, { error: "Пароль должен быть не менее 6 символов" })
        .max(32, { error: "Пароль слишком длинный" }),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
