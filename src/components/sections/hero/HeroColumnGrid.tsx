"use client";

import { motion, useReducedMotion } from "motion/react";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

type Cta = { text: string; href?: string };

type HeroColumnGridProps = {
  title?: string;
  description?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function HeroColumnGrid({
  title = "Powering Projects. Connecting Possibilities.",
  description = "Professional electrical contracting solutions for residential and commercial projects in South Florida. License EC13006261.",
  primaryButton = { text: "Request an Estimate", href: "/contact" },
  secondaryButton = { text: "Call Now", href: "tel:3057754516" },
  imageSrc = "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67983.jpg?_wi=1",
  imageAlt = "Professional electrician working on high-voltage electrical switchboard panel",
  videoSrc,
  introDelay = 0.2,
  ariaLabel,
  className = "",
}: HeroColumnGridProps) {
  const reduce = !!useReducedMotion();

  return (
    <section
      aria-label={ariaLabel || "Hero section"}
      className={`relative z-[2] bg-background text-deep-foreground ${className}`}
    >
      <TerminalNotch bottom={{}} className="bg-deep pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center">
          {/* Section Label Badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
            className="mb-6 flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-1.5 border border-white/20 shadow-md backdrop-blur-sm"
          >
            <div aria-hidden="true" className="size-2 bg-accent rounded-full animate-pulse" />
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">
              <span className="text-[#3b82f6]">HIGH POWER</span>{" "}
              <span className="text-accent">ELECTRIC</span>{" "}
              <span>SERVICES GROUP</span> • EST. 1991 • LIC #EC13006261
            </p>
          </motion.div>

          {/* Heading */}
          <TerminalTitleSweep
            tag="h1"
            text={title}
            from="rgba(255,255,255,0.25)"
            flash="var(--accent)"
            final="#ffffff"
            delay={introDelay + 0.1}
            className="max-w-[16em] font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-normal leading-[0.98] tracking-[-0.04em] text-white text-balance"
          />

          {/* Description */}
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay + 0.3 }}
              className="mt-6 max-w-[36rem] text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-[1.4] text-white/80"
            >
              {description}
            </motion.p>
          )}

          {/* Action Buttons */}
          {(primaryButton || secondaryButton) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay + 0.45 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {primaryButton && (
                <a href={primaryButton.href || "/contact"} className="btn-primary min-h-[3.25rem] px-8 tracking-[0.125rem]">
                  <p className="btn-label">{primaryButton.text}</p>
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href || "tel:3057754516"} className="btn-secondary min-h-[3.25rem] bg-white/10 text-white hover:text-accent px-8 tracking-[0.125rem]">
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
            </motion.div>
          )}

          {/* Electrical Work Media Cards */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EXPO_OUT, delay: introDelay + 0.5 }}
            className="mt-12 w-full max-w-[64rem] grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          >
            {/* Primary Electrical Work Photo / Video */}
            <div className="h-[360px] sm:h-[420px] rounded-[var(--radius-card)] overflow-hidden border border-white/10 relative group shadow-2xl">
              {videoSrc ? (
                <video src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline aria-label={imageAlt} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <Media
                  src={imageSrc}
                  alt={imageAlt}
                  decoding="async"
                  fetchPriority="high"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-end text-left">
                <p className="font-mono text-xs text-accent uppercase tracking-wider font-semibold">Master Craftsmanship</p>
                <p className="font-[family-name:var(--font-heading)] text-lg text-white font-medium mt-1">
                  Commercial & Residential Electrical Systems
                </p>
              </div>
            </div>

            {/* Secondary Electrical Work Photo */}
            <div className="h-[360px] sm:h-[420px] rounded-[var(--radius-card)] overflow-hidden border border-white/10 relative group shadow-2xl">
              <Media
                src="https://img.b2bpic.net/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-52159.jpg?_wi=1"
                alt="Electrical panel breaker installation with precision wiring and contactors"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-end text-left">
                <p className="font-mono text-xs text-accent uppercase tracking-wider font-semibold">Precision Contracting</p>
                <p className="font-[family-name:var(--font-heading)] text-lg text-white font-medium mt-1">
                  Main Panel Upgrades & Circuit Troubleshooting
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </TerminalNotch>
    </section>
  );
}
