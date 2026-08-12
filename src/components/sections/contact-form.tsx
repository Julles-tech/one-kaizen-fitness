"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { Field, inputClasses } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";

const interests = [
  { value: "gym-access", label: "Open Gym Access" },
  { value: "personal-coaching", label: "Personal Coaching" },
  { value: "boxing-circuit", label: "Boxing / Circuit Training" },
  { value: "question", label: "Just have a question" },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", phone: "", interest: "gym-access", message: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-md border border-electric/40 bg-electric/5 p-10 text-center">
        <CheckCircle2 size={40} className="text-electric" />
        <h3 className="font-display text-2xl uppercase tracking-wide text-ink">Message sent</h3>
        <p className="max-w-sm text-sm text-ink-soft">
          Thanks for reaching out — we typically reply within a day. For a faster response,
          message us directly on Facebook Messenger.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputClasses(!!errors.name)}
            {...register("name")}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClasses(!!errors.email)}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="09XX XXX XXXX"
            className={inputClasses(!!errors.phone)}
            {...register("phone")}
          />
        </Field>
        <Field label="I'm interested in" htmlFor="interest" error={errors.interest?.message}>
          <select id="interest" className={inputClasses(!!errors.interest)} {...register("interest")}>
            {interests.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us your goal, schedule, or any questions about rates."
          className={inputClasses(!!errors.message)}
          {...register("message")}
        />
      </Field>

      {status === "error" && (
        <div role="alert" className="flex items-center gap-2 rounded-sm border border-red-400/40 bg-red-400/5 px-4 py-3 text-sm text-red-300">
          <AlertCircle size={16} className="shrink-0" />
          Something went wrong sending your message. Please try again, or message us directly on
          Messenger.
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        <Send size={16} />
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
