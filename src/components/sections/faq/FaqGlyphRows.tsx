"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title: string; description: string };

type FaqGlyphRowsProps = {
  label?: string;
  title?: string;
  description?: string;
  button?: { text: string; href: string };
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const defaults: Question[] = [
  {
    title: "Are you fully licensed and insured?",
    description: "Yes, High Power Electric Services Group (established in 1991) is a professional electrical contractor operating under Florida license EC13006261.",
  },
  {
    title: "What areas in South Florida do you serve?",
    description: "We are based in Miami Lakes, FL 33018, and serve residential and commercial clients across the surrounding South Florida region.",
  },
  {
    title: "Do you offer emergency electrical services?",
    description: "Please call our main office line at (305) 775-4516 to check current availability for urgent electrical assistance.",
  },
  {
    title: "How do I request a project estimate?",
    description: "You can complete our online estimate request form or contact Jesus Colina directly by phone or email at jcolina@hpowerelectric.com.",
  },
  {
    title: "Do you handle both commercial and residential projects?",
    description: "Yes, we provide specialized electrical contracting services for both residential properties and commercial facilities.",
  },
  {
    title: "What details should I include with my inquiry?",
    description: "Please share your project address, contact information, property type, and a description of the electrical work required.",
  },
];

export default function FaqGlyphRows({
  label = "FAQ",
  title = "Common Questions",
  description = "Get answers regarding our electrical contracting services, state licensing, and South Florida service area.",
  button = { text: "Request Estimate", href: "#contact" },
  items = defaults,
  ariaLabel,
  className,
}: FaqGlyphRowsProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-12 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col lg:sticky lg:top-[8rem] lg:col-span-5 lg:self-start">
          {label && (
            <div className="flex items-center gap-2 mb-2">
              <div aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-muted-foreground font-semibold">{label}</p>
            </div>
          )}
          <TerminalTitleSweep
            text={title}
            className="max-w-[16em] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-normal leading-none tracking-[-0.04em] text-foreground"
          />
          {description && (
            <p className="mt-4 max-w-[36rem] text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{description}</p>
          )}

          {button && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
              className="relative mt-8 max-w-[26rem] rounded-[var(--radius-card)] bg-card p-6 text-card-foreground border border-border/50 shadow-sm"
            >
              <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.75rem] bg-card [clip-path:polygon(0.75rem_0,calc(100%-0.75rem)_0,100%_100%,0_100%)]" />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">Have more questions?</p>
              <p className="mt-2 font-[family-name:var(--font-heading)] text-lg text-foreground font-medium">Contact our Miami Lakes office directly for tailored estimates.</p>
              <a href={button.href} className="btn-primary mt-4 min-h-[2.875rem] w-full tracking-[0.125rem]">
                <p className="btn-label">{button.text}</p>
              </a>
            </motion.div>
          )}
        </div>

        <ul className="min-w-0 lg:col-span-7 lg:col-start-6">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: Math.min(index, 6) * 0.05 }}
                className="relative border-b border-border/60"
              >
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-[family-name:var(--font-heading)] text-lg font-medium tracking-tight text-foreground outline-none transition-colors hover:text-accent focus-visible:ring-2"
                  >
                    <span>{item.title}</span>
                    <div
                      aria-hidden="true"
                      className={cn(
                        "relative size-5 shrink-0 text-foreground transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]",
                        isOpen && "rotate-45 text-accent"
                      )}
                    >
                      <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                    </div>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${uid}-a${index}`}
                      role="region"
                      aria-labelledby={`${uid}-q${index}`}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[40em] pb-5 pr-8 font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
