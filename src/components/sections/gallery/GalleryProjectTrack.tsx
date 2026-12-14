"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Project = { title: string; imageSrc: string; imageAlt?: string; href?: string };

type GalleryProjectTrackProps = {
  label?: string;
  title?: string;
  items?: Project[];
  hoverLabel?: string;
  button?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const DEFAULT_ITEMS: Project[] = [
  {
    title: "24/7 Emergency Service & Rapid Response Unit",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797244252466-x3oq0pu4.png?_wi=3",
    imageAlt: "High Power Electrical Services Group official 24/7 service vehicle",
    href: "#contact",
  },
  {
    title: "Commercial Lighting Upgrade",
    imageSrc: "https://img.b2bpic.net/free-photo/fantastic-mosque-architecture-islamic-new-year-celebration_23-2151457446.jpg",
    imageAlt: "Fantastic mosque architecture for islamic new year celebration",
    href: "#contact",
  },
  {
    title: "Industrial Distribution Panel",
    imageSrc: "https://img.b2bpic.net/free-photo/electrical-technician-looking-focused-while-working-switchboard-with-fuses_169016-23714.jpg",
    imageAlt: "Electrical technician looking focused while working in a switchboard with fuses",
    href: "#contact",
  },
  {
    title: "Office Power Infrastructure",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-business-skyscraper-with-metal-bars_1127-2184.jpg",
    imageAlt: "Modern business skyscraper with metal bars",
    href: "#contact",
  },
  {
    title: "Circuit Breaker Retrofit",
    imageSrc: "https://img.b2bpic.net/free-photo/electric-machines-switches-isolated-white-close-up-connect-marker-cable-device_169016-4123.jpg",
    imageAlt: "electric machines, switches, isolated on white, close-up, connect marker cable to the device",
    href: "#contact",
  },
  {
    title: "High Voltage Service Panel",
    imageSrc: "https://img.b2bpic.net/free-photo/mechanic-holding-digital-tablet_107420-95942.jpg",
    imageAlt: "Mechanic holding digital tablet",
    href: "#contact",
  },
];

export default function GalleryProjectTrack({
  label = "Portfolio",
  title = "Featured Electrical Work",
  items = DEFAULT_ITEMS,
  button = { text: "Request Estimate", href: "#contact" },
  ariaLabel,
  className,
}: GalleryProjectTrackProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mx-auto mb-12 flex max-w-[60rem] flex-col items-center gap-3 text-center lg:mb-16">
          {label && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
            </div>
          )}
          <TerminalTitleSweep
            text={title}
            className="max-w-[18em] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-normal leading-[1] tracking-[-0.04em] text-foreground"
          />
          {button && (
            <div className="mt-4">
              <a href={button.href} className="btn-primary min-h-[2.75rem] px-6 tracking-[0.125rem]">
                <p className="btn-label">{button.text}</p>
              </a>
            </div>
          )}
        </div>

        {/* Grid of Notch Case Items */}
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => {
            const Tag = item.href ? "a" : "div";
            return (
              <motion.li
                key={`${index}-${item.title}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: (index % 3) * 0.1 }}
                className="min-w-0"
              >
                <Tag {...(item.href ? { href: item.href } : {})} className="group flex flex-col h-full">
                  <TerminalReveal className="w-full">
                    <TerminalNotch
                      top={index % 2 === 0 ? { size: 0.5, position: 0.35 } : undefined}
                      bottom={index % 2 === 1 ? { size: 0.5, position: 0.65 } : undefined}
                      cornerRadius={12}
                      className="w-full aspect-[4/3] bg-muted/30 overflow-hidden relative"
                    >
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt || item.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </TerminalNotch>
                  </TerminalReveal>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-foreground/15 pt-3">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      <span>{pad(index + 1)}</span> • Electrical
                    </p>
                  </div>

                  <div className="mt-2 flex-grow">
                    <h3 className="inline font-[family-name:var(--font-heading)] text-lg font-normal leading-snug tracking-[-0.02em] text-foreground bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[0.1em] transition-[background-size] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:bg-[length:100%_1px]">
                      {item.title}
                    </h3>
                  </div>
                </Tag>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
