import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 chars"),
  email: z.string().email(),
});

export type UserInput = z.infer<typeof userSchema>;