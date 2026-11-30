import { z } from "zod"

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email."),
  message: z.string().trim().min(10, "Please share a few more words."),
})

export type InquiryFormData = z.infer<typeof inquirySchema>
