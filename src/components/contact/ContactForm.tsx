"use client";

import { useState } from "react";
import { Send, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormProps {
  dict: {
    contact: {
      form: {
        name: string;
        email: string;
        subject: string;
        message: string;
        send: string;
        sending: string;
        success: string;
        error: string;
      };
    };
  };
}

export function ContactForm({ dict }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "h-10 rounded-md border-border/70 bg-background/50 font-mono text-xs placeholder:text-muted-foreground/60";
  const labelClass =
    "font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground";

  return (
    <form onSubmit={handleSubmit} className="tech-card space-y-4 p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
        <span className="text-muted-foreground">
          <span className="text-primary">{"//"}</span> message.new
        </span>
        <span className="text-primary/70">[ post ]</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className={labelClass}>
            {dict.contact.form.name}
          </label>
          <Input
            id="contact-name"
            placeholder={dict.contact.form.name}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-email" className={labelClass}>
            {dict.contact.form.email}
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder={dict.contact.form.email}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={inputClass}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-subject" className={labelClass}>
          {dict.contact.form.subject}
        </label>
        <Input
          id="contact-subject"
          placeholder={dict.contact.form.subject}
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={labelClass}>
          {dict.contact.form.message}
        </label>
        <Textarea
          id="contact-message"
          placeholder={dict.contact.form.message}
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="min-h-32 rounded-md border-border/70 bg-background/50 font-mono text-xs placeholder:text-muted-foreground/60"
          required
        />
      </div>

      <Button
        type="submit"
        disabled={status === "sending"}
        className="group/button h-10 w-full rounded-full font-mono text-[10px] uppercase tracking-[0.18em]"
      >
        <Send className="me-2 h-3.5 w-3.5" />
        {status === "sending" ? dict.contact.form.sending : dict.contact.form.send}
        <ArrowUpRight className="ms-2 h-3.5 w-3.5 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
      </Button>

      {status === "success" && (
        <p className="rounded-md border border-primary/25 bg-primary/[0.06] px-3 py-2 font-mono text-[10px] text-primary">
          {dict.contact.form.success}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-md border border-destructive/25 bg-destructive/[0.06] px-3 py-2 font-mono text-[10px] text-destructive">
          {dict.contact.form.error}
        </p>
      )}

      <p className="pt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
        encrypted_transmission · response_time &lt; 24h
      </p>
    </form>
  );
}
