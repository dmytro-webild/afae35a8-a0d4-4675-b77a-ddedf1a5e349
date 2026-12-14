import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import MirrorStage from "@/components/showcase/MirrorStage";
import { HEADPHONES_URL } from "@/components/kit/headphoneModel";

type Cta = { text: string; href?: string };

type HeroColumnGridProps = {
  title?: string;
  description?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  imageSrc?: string;
  imageAlt?: string;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

export default function HeroColumnGrid({
  title = "Powering Projects. Connecting Possibilities.",
  description = "Professional electrical contracting solutions for residential and commercial projects in South Florida. License EC13006261.",
  primaryButton = { text: "Request an Estimate", href: "/contact" },
  secondaryButton = { text: "Call Now", href: "tel:3057754516" },
  introDelay = 0.3,
  ariaLabel,
  className = "",
}: HeroColumnGridProps) {
  const reduce = !!useReducedMotion();
  const live = !reduce;

  const rise = (delay: number) =>
    live
      ? {
          initial: { opacity: 0, y: "1.25rem" },
          animate: { opacity: 1, y: "0rem" },
          transition: { duration: 1.1, ease: EASE_OUT, delay },
        }
      : {};

  return (
    <section
      aria-label={ariaLabel || "Hero section"}
      className={`relative min-h-svh w-full bg-deep text-white flex flex-col justify-between overflow-hidden pt-20 pb-8 ${className}`}
    >
      {/* Background Subtle Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(23,105,255,0.18),transparent_65%)]"
      />

      {/* Hero Header Content */}
      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center pt-6 lg:pt-10">
        <MaskedLineReveal
          tag="h1"
          text={title}
          immediate
          delay={introDelay}
          stagger={0.1}
          duration={1.1}
          className="w-[min(100%,48rem)] text-balance text-center font-[family-name:var(--font-heading)] text-[length:calc(var(--text-display)*1.1)] leading-[1.1] tracking-[-0.04em] text-white [font-weight:var(--heading-weight)]"
        />

        {description && (
          <motion.p
            {...rise(introDelay + 0.2)}
            className="mt-4 w-[min(100%,34rem)] text-balance text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.02em] text-white/85"
          >
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div
            {...rise(introDelay + 0.32)}
            className="mt-6 flex flex-wrap items-center justify-center gap-4"
          >
            {primaryButton && (
              <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone="lime" />
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href || "tel:3057754516"}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 font-sans text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>{secondaryButton.text}</span>
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* 3D Product Stage with Reflection */}
      <div className="relative z-0 mt-4 w-full h-[52svh] min-h-[360px] lg:h-[62svh] flex items-center justify-center">
        <MirrorStage
          modelSrc={HEADPHONES_URL}
          glow="#1769ff"
          tilt={5}
          swing={35}
          ariaLabel="3D product turning above a glossy floor mirror reflection"
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
