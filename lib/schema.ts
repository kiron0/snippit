import { z } from "zod"

import { FormatKey } from "@/lib/types"

export const formSchema = z.object({
  description: z.string().min(1, { message: "Description is required." }),
  tabTrigger: z.string().min(1, { message: "Tab trigger is required." }),
  snippet: z.string().min(1, { message: "Snippet cannot be empty." }),
  format: z.enum(Object.values(FormatKey)),
})
export type FormValues = z.infer<typeof formSchema>
