import { z } from 'zod';

export const usernamevalidation = z
    .string()
    .min(2, "username must be atleast 2 characters")
    .max(20, "Username must be no more than 20 Characters:")
    .regex(/^[a-zA-Z0-9_]{3,20}$/, "Username must not contain special character")



export const signUpSchema = z.object({
    username: usernamevalidation,
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "message must be at least 6 characters" })
})