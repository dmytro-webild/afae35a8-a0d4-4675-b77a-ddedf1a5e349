"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href?: string };

type CtaPlusBandProps = {
  label?: string;
  title?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  ariaLabel?: string;
  className?: string;
};

export default function CtaPlusBand({
  label = "Projects",
  title = "Our Professional Work",
  primaryButton = { text: "Request Estimate", href: "#contact" },
  secondaryButton = { text: "View Gallery", href: "#gallery" },
  ariaLabel,
  className,
}: CtaPlusBandProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative isolate text-accent-foreground py-12 lg:py-16", className)}>
      <TerminalNotch top={{ from: 1, to: -1 }} className="absolute inset-x-0 inset-y-0 -z-10 overflow-hidden bg-accent" />
      <div className="mx-auto flex w-[var(--container)] flex-col items-center py-16 text-center lg:py-24">
        {label && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center gap-2"
          >
            <div aria-hidden="true" className="size-2 rounded-full bg-deep" />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-deep/80 font-semibold">{label}</p>
          </motion.div>
        )}

        <TerminalTitleSweep
          text={title}
          from="rgba(5,36,36,0.3)"
          flash="#ffffff"
          final="#052424"
          className="max-w-[18ch] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-normal leading-[1] tracking-[-0.04em] text-deep"
        />

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
          >
            {primaryButton && (
              <a
                href={primaryButton.href || "#contact"}
                className="btn-primary min-h-[3.25rem] bg-deep px-8 tracking-[0.125rem] text-white before:bg-background hover:text-deep focus-visible:text-deep"
              >
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href || "#gallery"}
                className="btn-secondary min-h-[3.25rem] bg-deep/10 px-8 tracking-[0.125rem] text-deep before:bg-deep hover:text-accent focus-visible:text-accent"
              >
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
