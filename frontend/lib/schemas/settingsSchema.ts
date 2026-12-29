import { z } from "zod";
import { passwordPolicy } from "./passwordPolicy";
import { MAX_PASSWORD_LENGTH } from "@/lib/passwordRules";

export const passwordSchema = z
  .object({
    /* Not `passwordPolicy`: this is the password the account already has, and
       accounts predating the 12-character rule hold shorter ones. Judging it
       against today's rule would lock those users out of changing it, which is
       the opposite of what this endpoint is for. Length is capped only to stop
       an unbounded string reaching argon2. */
    currentPassword: z
      .string({ error: "Current password is required" })
      .min(1, "Current password is required")
      .max(MAX_PASSWORD_LENGTH),
    newPassword: passwordPolicy,
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type PasswordSchemaType = z.infer<typeof passwordSchema>;
