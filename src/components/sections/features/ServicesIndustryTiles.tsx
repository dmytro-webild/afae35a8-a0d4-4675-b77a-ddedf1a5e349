"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Industry = {
  title: string;
  description?: string;
  facts?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
};

type ServicesIndustryTilesProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Industry[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");
const DESKTOP = "(min-width: 880px)";

const defaultItems: Industry[] = [
  {
    title: "Electrical Installations",
    description: "Seamless panel, fixture, and wiring installation services.",
    facts: ["Main panel and subpanel wiring", "Interior and exterior lighting", "Code compliant installation"],
    imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67983.jpg?_wi=1",
    imageAlt: "Male electrician in uniform working in a switchboard Electricity",
    href: "#contact",
  },
  {
    title: "Repairs & Diagnostics",
    description: "Rapid electrical troubleshooting and prompt repairs.",
    facts: ["Circuit breaker troubleshooting", "Fault location and repair", "Emergency electrical response"],
    imageSrc: "https://img.b2bpic.net/free-photo/electrician-adjusts-switchboard-tool-work-cable-connection_169016-68424.jpg?_wi=1",
    imageAlt: "Electrician adjusts switchboard tool work cable connection",
    href: "#contact",
  },
  {
    title: "New Construction",
    description: "Full electrical design and wiring for new builds.",
    facts: ["Complete rough-in wiring", "Commercial and residential", "Permit compliance inspection"],
    imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-working-with-drill_23-2149366711.jpg?_wi=1",
    imageAlt: "Medium shot man working with drill",
    href: "#contact",
  },
  {
    title: "System Upgrades",
    description: "Electrical panel upgrades and capacity expansions.",
    facts: ["200 amp panel upgrades", "EV charger installation", "Surge protection systems"],
    imageSrc: "https://img.b2bpic.net/free-photo/view-tiny-music-boxes-collection_23-2150545634.jpg",
    imageAlt: "View of tiny music boxes collection",
    href: "#contact",
  },
];

export default function ServicesIndustryTiles({
  label = "Services",
  title = "Comprehensive Electrical Solutions",
  description = "Professional electrical contractor solutions tailored for South Florida homes and commercial facilities.",
  items = defaultItems,
  linkText = "Request Quote",
  ariaLabel,
  className,
}: ServicesIndustryTilesProps) {
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(() => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches);
  const intent = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  const count = items.length;
  const grow = Math.max(2.4, count * 0.65);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      window.clearTimeout(intent.current);
    };
  }, []);

  const hoverOpen = (index: number) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => setActive(index), 140);
  };

  const rise = (open: boolean, step: number): CSSProperties =>
    reduce
      ? {}
      : {
          opacity: open ? 1 : 0,
          transform: open ? "translate3d(0,0,0)" : "translate3d(0,1.25rem,0)",
          transitionProperty: "opacity, transform",
          transitionDuration: open ? "800ms" : "200ms",
          transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
          transitionDelay: open ? `${0.2 + step * 0.08}s` : "0s",
        };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && (
            <div className="flex items-center gap-2 mb-2">
              <div aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-muted-foreground font-semibold">{label}</p>
            </div>
          )}
          <TerminalTitleSweep
            text={title}
            className="mt-2 max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-[family-name:var(--font-heading)] font-normal text-foreground"
          />
          {description && (
            <p className="mt-4 max-w-[38rem] text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{description}</p>
          )}
        </div>

        <ul
          onPointerLeave={() => window.clearTimeout(intent.current)}
          style={{ "--n": count, "--g": grow } as CSSProperties}
          className="@container mt-12 flex flex-col gap-4 lg:min-h-[36rem] lg:flex-row lg:pt-3"
        >
          {items.map((card, index) => {
            const open = !desktop || index === active;
            return (
              <motion.li
                key={`${index}-${card.title}`}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: index * 0.08 }}
                onPointerEnter={desktop ? () => hoverOpen(index) : undefined}
                style={{ flexGrow: desktop ? (open ? grow : 1) : undefined }}
                className="relative min-w-0 transition-[flex-grow] duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] lg:basis-0"
              >
                {/* Notch tab indicator */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-[calc(100%-1px)] left-[14%] right-[14%] hidden h-[0.875rem] origin-bottom bg-deep transition-transform duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)] [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)] lg:block",
                    open ? "scale-y-100 delay-150" : "scale-y-0"
                  )}
                />
                <div
                  className={cn(
                    "relative isolate flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] transition-colors duration-500 border border-border/40",
                    open
                      ? "bg-deep text-white"
                      : "bg-[#f4f6f6] text-foreground hover:bg-[#eaeaea]"
                  )}
                >
                  {/* Background Media when open */}
                  {card.imageSrc && (
                    <div
                      aria-hidden="true"
                      className={cn("absolute inset-0 -z-10 transition-opacity duration-700 ease-out", open ? "opacity-100" : "opacity-0")}
                    >
                      <Media
                        src={card.imageSrc}
                        alt={card.imageAlt || card.title}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)]",
                          open ? "scale-100" : "scale-105"
                        )}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
                    </div>
                  )}

                  <div className="relative flex min-h-[22rem] grow flex-col p-6 sm:p-8 lg:p-10 lg:w-[calc((100cqw-(var(--n)-1)*1rem)*var(--g)/(var(--g)+var(--n)-1))]">
                    <div style={rise(open, 0)} className="font-mono text-xs uppercase tracking-[0.18em] opacity-70">
                      <span>{pad(index + 1)}</span>
                    </div>
                    <h3
                      style={rise(open, 1)}
                      className="mt-3 text-balance font-[family-name:var(--font-heading)] text-2xl xl:text-3xl font-normal leading-[1.1] tracking-[-0.02em]"
                    >
                      {card.title}
                    </h3>
                    {card.description && (
                      <p style={rise(open, 2)} className="mt-4 text-[length:var(--text-body)] leading-[1.4] opacity-90 max-w-[32rem]">
                        {card.description}
                      </p>
                    )}

                    {/* Bullet facts */}
                    {card.facts && card.facts.length > 0 && (
                      <ul style={rise(open, 3)} className="mt-6 flex flex-col gap-2 border-t border-white/20 pt-4 max-w-[32rem]">
                        {card.facts.map((fact, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-white/90">
                            <span className="size-1.5 rounded-full bg-accent shrink-0" />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div style={rise(open, 4)} className="mt-auto flex justify-start pt-6">
                      <a
                        href={card.href || "#contact"}
                        tabIndex={open ? undefined : -1}
                        className="btn-primary min-h-[3rem] px-6 tracking-[0.125rem]"
                      >
                        <p className="btn-label">{linkText}</p>
                      </a>
                    </div>
                  </div>

                  {/* Collapsed Button state */}
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={card.title}
                    tabIndex={open ? -1 : undefined}
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className={cn(
                      "group absolute inset-0 hidden cursor-pointer flex-col justify-between p-6 text-left transition-opacity focus-visible:outline-2",
                      open ? "pointer-events-none opacity-0 duration-200" : "opacity-100 delay-200 duration-500 lg:flex"
                    )}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{pad(index + 1)}</span>
                      <div aria-hidden="true" className="relative size-3 shrink-0 transition-transform duration-300 group-hover:rotate-90">
                        <div className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <div className="absolute left-1/2 top-0 h-full w-px bg-current" />
                      </div>
                    </div>
                    <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-lg leading-none tracking-tight [writing-mode:vertical-rl] rotate-180">
                      {card.title}
                    </p>
                  </button>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
