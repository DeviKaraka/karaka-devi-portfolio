"use client";

import { useRef, useState, ComponentType, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { personal } from "@/data/resumeData";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error(
        "EmailJS is not configured. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to your .env.local file. See README.md."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section" aria-label="Contact">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Contact
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Let's build something <span className="text-gradient">together</span>
      </motion.h2>

      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          <p className="leading-relaxed text-light-200/80">
            Have a role, project, or collaboration in mind? My inbox is open — I usually reply within a day or two.
          </p>
          <ContactRow icon={Mail} label="Email" value={personal.email} href={`mailto:${personal.email}`} />
          <ContactRow icon={Phone} label="Phone" value={personal.phone} href={`tel:${personal.phone}`} />
          <ContactRow icon={MapPin} label="Location" value={personal.location} />
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass space-y-5 rounded-3xl p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" type="text" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <Field label="Subject" name="subject" type="text" required />
          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-light-200/70">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-light-100 placeholder:text-light-200/30 focus:border-accent-blue/60 focus:outline-none"
              placeholder="Tell me about the opportunity or project..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-grad-primary px-6 py-3.5 text-sm font-medium text-white shadow-glow-blue transition hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={16} /> Send Message
              </>
            )}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 size={16} /> Message sent — thanks for reaching out!
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-rose-400">
              <XCircle size={16} /> Couldn&apos;t send right now. Configure EmailJS keys (see README) or email me
              directly at {personal.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:shadow-glow-purple">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-grad-primary/20 text-accent-blue">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-light-200/60">{label}</p>
        <p className="text-sm font-medium text-light-100">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} aria-label={label}>
      {content}
    </a>
  ) : (
    content
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-medium text-light-200/70">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-light-100 placeholder:text-light-200/30 focus:border-accent-blue/60 focus:outline-none"
      />
    </div>
  );
}
