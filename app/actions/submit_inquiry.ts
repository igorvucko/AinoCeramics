"use server"

import { Resend } from "resend"
import { z } from "zod"

const resend = new Resend(process.env.RESEND_API_KEY)
const STUDIO_EMAIL = "1studio.aino@gmail.com"

const schema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  message: z.string().min(10, "Please share a few more words."),
  topic: z.string().optional(),
})

const subjects: Record<string, string> = {
  commission: "Commission",
  project: "Project",
  note: "Note",
}

export async function submitInquiry(prevState: any, formData: FormData) {
  const rawData = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    message: formData.get("message") as string,
    topic: (formData.get("topic") as string) || "note",
  }

  const validated = schema.safeParse(rawData)

  if (!validated.success) {
    return {
      success: false,
      errors: validated.error.flatten().fieldErrors,
      message: "",
    }
  }

  const topic = subjects[validated.data.topic || "note"] || "Note"

  try {
    await resend.emails.send({
      from: "AINO Studio <onboarding@resend.dev>",
      to: STUDIO_EMAIL,
      replyTo: validated.data.email,
      subject: `${topic} — ${validated.data.name}`,
      text: `
Regarding: ${topic}
Name: ${validated.data.name}
Email: ${validated.data.email}

Message:
${validated.data.message}
      `,
    })

    return { success: true, errors: {}, message: "" }
  } catch (error) {
    console.error("Failed to send inquiry:", error)
    return {
      success: false,
      errors: {},
      message: "Something went wrong. Please try again.",
    }
  }
}
