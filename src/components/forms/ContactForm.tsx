"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { services } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  eventDate: z.string().optional(),
  serviceInterest: z.string().min(1, "Select a service"),
  message: z.string().min(10, "Tell us a little more about your event"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("submitting");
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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} className="field" type="text" autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} className="field" type="email" autoComplete="email" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input {...register("phone")} className="field" type="tel" autoComplete="tel" />
        </Field>
        <Field label="Event Date" error={errors.eventDate?.message}>
          <input {...register("eventDate")} className="field" type="date" />
        </Field>
      </div>

      <Field label="Service" error={errors.serviceInterest?.message}>
        <select {...register("serviceInterest")} className="field" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Tell us about your event" error={errors.message?.message}>
        <textarea {...register("message")} className="field" rows={5} />
      </Field>

      <Button type="submit" variant="primary" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </Button>

      {status === "success" && (
        <p role="status" className="text-sm text-gold">
          Thank you — your enquiry has been sent. We&apos;ll reply within 24 hours.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          Something went wrong. Please try WhatsApp or email instead.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="uppercase tracking-[0.1em] text-ink/60 text-xs">{label}</span>
      {children}
      {error && (
        <span role="alert" className="text-xs text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}
