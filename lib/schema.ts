import { z } from "zod"

export const formSchema = z.object({
  description: z.string().min(1, { message: "Description is required." }),
  tabTrigger: z.string().min(1, { message: "Tab trigger is required." }),
  snippet: z.string().min(1, { message: "Snippet cannot be empty." }),
  format: z.enum(["vscode", "sublime", "atom", "zed"]),
})
