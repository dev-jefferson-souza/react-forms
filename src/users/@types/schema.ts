import { patterns } from "@/constants/patterns";
import { z } from "zod";

export const schema = z.object({
  name: z.string().min(1, { message: "Required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .refine((val) => patterns.email.test(val), {
      message: "Email not valid",
    }),
  state: z.array(z.string()).min(1).max(2),
  languageSpoken: z.array(z.string()).min(1).max(2),
  gender: z.string().min(1, { message: "Required" }),
  skills: z.array(z.string()).max(2, { message: "Max 2 skills" }),
});

export type Schema = z.infer<typeof schema>;

export const defaultValues: Schema = {
  name: "",
  email: "",
  state: [],
  languageSpoken: [],
  gender: "",
  skills: [],
};
