"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { services } from "@/lib/data";

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  org: z.string().min(2, "Organization name is required"),
  service: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(20, "Tell us a little more (at least 20 characters)").max(2000),
});

type QuoteValues = z.infer<typeof quoteSchema>;

async function submitForm(body: Record<string, unknown>) {
  const res = await fetch("/api/quote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
  if (!res.ok || !data.success) {
    throw new Error(data.error ?? "Something went wrong. Please try again.");
  }
}

export function QuoteForm() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { service: "", budget: "" },
  });
  const [serverError, setServerError] = useState<string | null>(null);

  async function onSubmit(values: QuoteValues) {
    setServerError(null);
    try {
      await submitForm(values);
      toast.success("Request received! We'll reply within one business day.");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Network error — please try again.";
      setServerError(message);
      toast.error("We couldn't send your request");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass space-y-5 rounded-3xl p-7 md:p-9"
    >
      {serverError && (
        <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {serverError}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="quote-name">Your name</Label>
          <Input
            id="quote-name"
            placeholder="Jane Doe"
            className="glass-input"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="quote-email">Work email</Label>
          <Input
            id="quote-email"
            type="email"
            placeholder="jane@yourorg.org"
            className="glass-input"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="quote-org">Organization</Label>
        <Input
          id="quote-org"
          placeholder="Your nonprofit's name"
          className="glass-input"
          aria-invalid={!!errors.org}
          {...register("org")}
        />
        {errors.org && <p className="text-sm text-destructive">{errors.org.message}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Service needed</Label>
          <Select
            onValueChange={(v) => setValue("service", String(v ?? ""), { shouldValidate: true })}
          >
            <SelectTrigger className="glass-input w-full">
              <SelectValue placeholder="Select a service (optional)" />
            </SelectTrigger>
            <SelectContent>
              {services.map((s) => (
                <SelectItem key={s.slug} value={s.slug}>
                  {s.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Project budget</Label>
          <Select
            onValueChange={(v) => setValue("budget", String(v ?? ""), { shouldValidate: true })}
          >
            <SelectTrigger className="glass-input w-full">
              <SelectValue placeholder="Select a range (optional)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="under-3k">Under $3,000</SelectItem>
              <SelectItem value="3k-10k">$3,000 – $10,000</SelectItem>
              <SelectItem value="10k-plus">$10,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="quote-message">About your project</Label>
        <Textarea
          id="quote-message"
          rows={5}
          placeholder="What are you raising funds for? Deadline, amount, and current stage help us respond fast."
          className="glass-input resize-none"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        {isSubmitting ? "Sending…" : "Request My Free Quote"}
      </Button>
    </form>
  );
}

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(2, "Please add a subject").max(200),
  message: z.string().min(10, "Message is too short").max(5000),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const [serverError, setServerError] = useState<string | null>(null);

  async function onSubmit(values: ContactValues) {
    setServerError(null);
    try {
      await submitForm({ ...values, org: values.subject });
      toast.success("Message sent! We'll reply within one business day.");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Network error — please try again.";
      setServerError(message);
      toast.error("We couldn't send your message");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass space-y-5 rounded-3xl p-7 md:p-9"
    >
      {serverError && (
        <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {serverError}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Your name</Label>
          <Input
            id="contact-name"
            placeholder="Jane Doe"
            className="glass-input"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Work email</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="jane@yourorg.org"
            className="glass-input"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          placeholder="How can we help?"
          className="glass-input"
          aria-invalid={!!errors.subject}
          {...register("subject")}
        />
        {errors.subject && <p className="text-sm text-destructive">{errors.subject.message}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={6}
          placeholder="Tell us about your organization and what you're working on."
          className="glass-input resize-none"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
