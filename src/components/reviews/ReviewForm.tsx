"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ReviewForm() {
  const [form, setForm] = useState({ name: "", role: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to submit review");
      }

      setForm({ name: "", role: "", message: "" });
      setStatus("Thank you! Your review was submitted for admin approval.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        required
        placeholder="Your name"
        value={form.name}
        onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
      />
      <Input
        placeholder="Your role (optional)"
        value={form.role}
        onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
      />
      <Textarea
        required
        rows={3}
        placeholder="Write your review"
        value={form.message}
        onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
      />
      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Submitting..." : "Submit review"}
      </Button>
      {status ? <p className="text-xs text-muted-foreground">{status}</p> : null}
    </form>
  );
}
