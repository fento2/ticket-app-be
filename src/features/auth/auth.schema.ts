import { z } from "zod";

const signUpSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
  username: z
    .string()
    .min(4, "Username must be at least 4 characters long")
    .regex(/^[A-Za-z0-9]+$/, "Username can only contain letters and numbers"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one symbol"),
  addReferral: z.string().optional(),
});

const emailSchema = z.object({
  email: z.email("Invalid email address"),
});

const verifyOtpSchema = z.object({
  otp: z.string().nonempty("otp required"),
  sessionId: z.string().nonempty("sessionId required"),
});

const sessionIdSchema = z.object({
  sessionId: z.uuid(),
});

type SignUpInput = z.infer<typeof signUpSchema>;
type EmailInput = z.infer<typeof emailSchema>;
type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
type SessionIdInput = z.infer<typeof sessionIdSchema>;

export { signUpSchema, emailSchema, verifyOtpSchema, sessionIdSchema };
export type { SignUpInput, EmailInput, VerifyOtpInput, SessionIdInput };
