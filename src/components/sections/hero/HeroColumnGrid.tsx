"use client";

import { motion, useReducedMotion } from "motion/react";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import MirrorStage from "@/components/showcase/MirrorStage";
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

const ATTACHED_MODEL_URL = "https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/models/61d18d47-051b-48c6-8b62-1befd5583924.glb";

export default function HeroColumnGrid({
  title = "Powering Projects. Connecting Possibilities.",
  description = "Professional electrical contracting solutions for residential and commercial projects in South Florida. License EC13006261.",
  primaryButton = { text: "Request an Estimate", href: "/contact" },
  secondaryButton = { text: "Call Now", href: "tel:3057754516" },
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797244252466-x3oq0pu4.png?_wi=2",
  imageAlt = "High Power Electrical Services Group official 24/7 emergency service van",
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
          {/* Section Label */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
            className="mb-4 flex items-center gap-2"
          >
            <div aria-hidden="true" className="size-2 bg-accent rounded-full" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-white/80">
              Licensed Electrical Contractor • EC13006261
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

          {/* Buttons */}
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

          {/* Media / 3D Model Stage below text */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EXPO_OUT, delay: introDelay + 0.5 }}
            className="mt-12 w-full max-w-[64rem] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            {/* 3D Model */}
            <div className="lg:col-span-7 h-[380px] sm:h-[420px] rounded-[var(--radius-card)] overflow-hidden bg-white/5 border border-white/10 p-2 shadow-2xl">
              <MirrorStage
                modelSrc={ATTACHED_MODEL_URL}
                glow="#abff02"
                tilt={4}
                swing={25}
                ariaLabel="3D Electrical equipment representation"
                className="size-full"
              />
            </div>

            {/* Service Vehicle Photo Frame */}
            {imageSrc && (
              <div className="lg:col-span-5 h-[380px] sm:h-[420px] rounded-[var(--radius-card)] overflow-hidden border border-white/10 relative group">
                <Media
                  src={imageSrc}
                  alt={imageAlt}
                  decoding="async"
                  fetchPriority="high"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-left">
                  <p className="font-mono text-xs text-accent uppercase tracking-wider">24/7 Response Unit</p>
                  <p className="font-[family-name:var(--font-heading)] text-lg text-white font-medium mt-1">
                    High Power Electrical Services Group
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </TerminalNotch>
    </section>
  );
}
