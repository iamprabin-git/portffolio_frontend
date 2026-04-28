"use client";

import { FormEvent, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setStatus("err");
      return;
    }

    event.currentTarget.reset();
    setStatus("ok");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldContent>
          <Input name="name" placeholder="Your name" required autoComplete="name" />
        </FieldContent>
      </Field>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <FieldContent>
          <Input name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
        </FieldContent>
      </Field>
      <Field>
        <FieldLabel>Message</FieldLabel>
        <FieldContent>
          <Textarea name="message" rows={5} placeholder="Your message" required />
        </FieldContent>
      </Field>
      <Button type="submit" className="w-full">
        Send inquiry
      </Button>
      {status === "ok" ? (
        <Alert>
          <AlertTitle>Sent</AlertTitle>
          <AlertDescription>Your message was delivered successfully.</AlertDescription>
        </Alert>
      ) : null}
      {status === "err" ? (
        <Alert variant="destructive">
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>Could not send your message. Try again later.</AlertDescription>
        </Alert>
      ) : null}
    </form>
  );
}
