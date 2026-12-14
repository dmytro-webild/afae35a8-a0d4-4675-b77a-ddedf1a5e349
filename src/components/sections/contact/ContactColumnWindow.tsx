"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type ContactColumnWindowProps = {
  label?: string;
  title?: string;
  description?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  images?: Photo[];
  ariaLabel?: string;
  labels?: { name: string; company: string; email: string; message: string };
  className?: string;
};

const defaults: Photo[] = [
  { imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67983.jpg?_wi=2", imageAlt: "Electrician working on electrical switchboard" },
  { imageSrc: "https://img.b2bpic.net/free-photo/man-electrical-technician-working-switchboard-with-fuses_169016-24224.jpg?_wi=2", imageAlt: "Electrician in overalls focused on work in switchboard with fuses using tablet" },
  { imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-works-switchboard-overalls-against-backdrop-emergency-lighting_169016-66391.jpg?_wi=2", imageAlt: "A male electrician works in a switchboard using an electrical connection cable" }
];

export default function ContactColumnWindow({
  label = "Contact",
  title = "Request an Estimate",
  description = "Get in touch with High Power Electric Services Group (established in 1991) for fast, professional electrical contractor services in South Florida.",
  submitText = "Submit Request",
  successText = "Thank you. We will reply with an estimate.",
  sendingText = "Sending request...",
  errorText = "Unable to send. Please call (305) 775-4516.",
  images = defaults,
  ariaLabel,
  labels = { name: "Full Name", company: "Project Type or Location", email: "Email Address", message: "Project Details" },
  className,
}: ContactColumnWindowProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const form = useSiteForm();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {label && (
          <div className="flex items-center gap-2 mb-2">
            <div aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-muted-foreground font-semibold">{label}</p>
          </div>
        )}
        <TerminalTitleSweep
          text={title}
          className="max-w-[16em] text-balance text-center font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-normal leading-none tracking-[-0.04em] text-foreground"
        />
        {description && (
          <p className="mt-4 max-w-[38rem] text-balance text-center font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{description}</p>
        )}

        <div className="mt-12 grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Side Information and Photos */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-[var(--radius-card)] bg-card p-6 border border-border/50 shadow-sm">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground font-semibold bg-accent inline-block px-2.5 py-1 rounded mb-3">Miami Lakes Office</p>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
                <span className="text-[#0047AB]">High Power</span> <span className="text-[#F26522]">Electric</span> Services Group
              </h3>
              <p className="font-mono text-xs text-muted-foreground mt-1 font-medium">License: EC13006261 • Est. 1991</p>

              <ul className="mt-6 flex flex-col gap-3 font-[family-name:var(--font-body)] text-sm border-t border-border/50 pt-4">
                <li className="flex items-center gap-3 text-foreground">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider w-16 shrink-0 font-semibold">Address:</span>
                  <span>16818 NW 91st Ct, Miami Lakes, FL 33018</span>
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider w-16 shrink-0 font-semibold">Phone:</span>
                  <a href="tel:3057754516" className="hover:text-accent font-medium transition-colors">(305) 775-4516</a>
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider w-16 shrink-0 font-semibold">Email:</span>
                  <a href="mailto:jcolina@hpowerelectric.com" className="hover:text-accent font-medium transition-colors">jcolina@hpowerelectric.com</a>
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider w-16 shrink-0 font-semibold">Contact:</span>
                  <span>Jesus Colina</span>
                </li>
              </ul>
            </div>

            {/* Photo Cards */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {images.slice(0, 2).map((photo, idx) => (
                  <div key={idx} className="aspect-[4/3] rounded-[var(--radius)] overflow-hidden border border-border/50 bg-muted">
                    <Media src={photo.imageSrc} alt={photo.imageAlt || ""} loading="lazy" decoding="async" className="size-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="relative min-w-0 rounded-[var(--radius-card)] bg-deep p-6 sm:p-8 lg:p-10 text-deep-foreground shadow-2xl lg:col-span-7"
          >
            <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />
            <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
              {form.honeypot}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${uid}-name`} className="text-sm font-medium text-white/90">
                    {labels.name} *
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jesus Colina"
                    disabled={form.sent}
                    className="w-full border-0 border-b border-white/25 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/40"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor={`${uid}-email`} className="text-sm font-medium text-white/90">
                    {labels.email} *
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jcolina@hpowerelectric.com"
                    disabled={form.sent}
                    className="w-full border-0 border-b border-white/25 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/40"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-company`} className="text-sm font-medium text-white/90">
                  {labels.company}
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  placeholder="e.g. Commercial Facility or Residence in Miami Lakes"
                  disabled={form.sent}
                  className="w-full border-0 border-b border-white/25 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/40"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-message`} className="text-sm font-medium text-white/90">
                  {labels.message} *
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  required
                  rows={4}
                  placeholder="Describe your electrical project, timing, or service requirements..."
                  disabled={form.sent}
                  className="w-full resize-none border-0 border-b border-white/25 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/40"
                />
              </div>

              <div className="mt-2 flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary min-h-[3.25rem] w-full tracking-[0.125rem] disabled:opacity-60"
                >
                  <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </button>

                <AnimatePresence>
                  {form.sent && (
                    <p role="status" className="text-center text-sm text-accent font-medium">
                      {successText}
                    </p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
