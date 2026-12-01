import { z } from "zod";

export const registerschema = z.object({
  name: z.string().min(3, "Name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must contain at least 6 characters"),
  age: z.coerce.number().int("Age is a whole number ").min(16,"Minimum age condition not met  ").max(100,"Enter a vaild age")
});