"use client"

import { useActionState } from "react"
import { submitInquiry } from "@/app/actions/submit_inquiry"

const initialState = {
  success: false,
  errors: {} as Record<string, string[]>,
  message: "",
}

export default function InquiryForm({
  eyebrow = "Write to the studio",
  messageLabel = "Message",
  topic = "note",
}: {
  eyebrow?: string
  messageLabel?: string
  topic?: string
}) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState)

  if (state.success) {
    return (
      <div className="py-16">
        <p className="max-w-xl font-serif text-3xl leading-relaxed font-light text-ink italic md:text-4xl">
          Received. The studio will reply by email.
        </p>
      </div>
    )
  }

  return (
    <div>
      <p className="mb-12 text-[10px] tracking-[0.3em] text-stone uppercase">{eyebrow}</p>

      <form action={formAction} className="space-y-12">
        <input type="hidden" name="topic" value={topic} />
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
          <Field label="Name" name="name" autoComplete="name" error={state.errors?.name?.[0]} />
          <Field label="Email" name="email" type="email" autoComplete="email" error={state.errors?.email?.[0]} />
        </div>

        <Field label={messageLabel} name="message" multiline error={state.errors?.message?.[0]} />

        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] text-ink uppercase transition hover:text-taupe disabled:opacity-40"
        >
          <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">
            {pending ? "Sending" : "Send"}
          </span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>

        {state.message && (
          <p className="text-[11px] text-stone italic" role="alert">{state.message}</p>
        )}
      </form>
    </div>
  )
}

function Field({
  label,
  name,
  type = "text",
  multiline = false,
  autoComplete,
  error,
}: {
  label: string
  name: string
  type?: string
  multiline?: boolean
  autoComplete?: string
  error?: string
}) {
  const fieldClass =
    "w-full border-b border-ink/20 bg-transparent py-3 font-light text-ink transition-colors focus:border-ink focus:outline-none"

  return (
    <div>
      <label htmlFor={name} className="mb-4 block text-[10px] tracking-[0.3em] text-stone uppercase">
        {label}
      </label>
      {multiline ? (
        <textarea id={name} name={name} rows={4} required minLength={10} className={`${fieldClass} resize-none`} />
      ) : (
        <input id={name} name={name} type={type} required autoComplete={autoComplete} className={fieldClass} />
      )}
      {error && <p className="mt-3 text-[11px] text-stone italic">{error}</p>}
    </div>
  )
}
