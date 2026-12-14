"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { name: string; role?: string; quote: string; imageSrc: string; imageAlt?: string };

type TestimonialDeepCoverflowProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Testimonial[] = [
  {
    name: "Megan Morales",
    role: "Homeowner, Miami Lakes",
    quote: "High Power Electric updated our main panel quickly and neatly. Professional team and clear communication throughout.",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-with-coffee-cup-cabin_53876-96615.jpg?_wi=1",
    imageAlt: "Woman with a coffee cup in a cabin",
  },
  {
    name: "Callum Henderson",
    role: "Commercial Manager",
    quote: "Their commercial electrical wiring for our building expansion was executed on schedule with outstanding precision.",
    imageSrc: "https://img.b2bpic.net/free-photo/smiling-businessman-using-laptop-restaurant_23-2147956341.jpg?_wi=1",
    imageAlt: "Smiling businessman using laptop in restaurant",
  },
  {
    name: "Lauren Okafor",
    role: "Retail Property Owner",
    quote: "They diagnosed our lighting circuit issue fast and resolved it without disrupting our daily store hours.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-asian-woman-holds-cup-coffee-prepare-drinks-clients-cafe-working-s_1258-138290.jpg?_wi=1",
    imageAlt: "Portrait of smiling asian woman holds cup of coffee prepare drinks for clients in cafe working and s",
  },
  {
    name: "Liam Turner",
    role: "Facility Director",
    quote: "Solid technical work on our distribution panels. High Power Electric is our go-to team in South Florida.",
    imageSrc: "https://img.b2bpic.net/free-photo/worker-uniform-against-backdrop-agri-buildings_146671-19124.jpg",
    imageAlt: "worker in uniform against the backdrop agri buildings",
  },
  {
    name: "Olivia Patel",
    role: "Residential Client",
    quote: "Excellent service on our dedicated circuit installation. Clean work, prompt timing, and very reliable.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-candid-girl-watching-videos-laptop-enjoying-movie-eating-front-laptop_1258-281996.jpg",
    imageAlt: "Portrait of young candid girl watching videos on laptop enjoying movie and eating in front of laptop",
  },
];

export default function TestimonialDeepCoverflow({
  label = "Testimonials",
  title = "Trusted by South Florida Clients",
  description = "What local property owners say about working with our electrical team.",
  items = defaultItems,
  ariaLabel,
  className,
}: TestimonialDeepCoverflowProps) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = items[active] || items[0];

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative isolate text-white my-8", className)}>
      <TerminalNotch
        top={{ from: 0, to: -1 }}
        bottom={{ from: -1, to: 0 }}
        className="relative z-10 overflow-hidden bg-deep py-20 lg:py-28 text-white"
      >
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          {label && (
            <div className="flex items-center gap-2 mb-2">
              <div aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70 font-semibold">{label}</p>
            </div>
          )}

          {description && (
            <p className="font-[family-name:var(--font-body)] text-sm text-white/80 max-w-[32rem] mb-4">
              {description}
            </p>
          )}

          <h2 className="sr-only">{title}</h2>

          <AnimatePresence mode="wait">
            <motion.figure
              key={active}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col items-center max-w-[48rem]"
            >
              <blockquote className="mt-2 text-center">
                <TerminalTitleSweep
                  tag="p"
                  text={`“${current.quote}”`}
                  from="rgba(255,255,255,0.25)"
                  flash="var(--accent)"
                  final="#ffffff"
                  className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-normal leading-[1.15] tracking-[-0.03em] text-white"
                />
              </blockquote>

              <figcaption className="mt-8 flex flex-col items-center gap-3 border-t border-white/20 pt-6 sm:flex-row">
                {current.imageSrc && (
                  <Media
                    src={current.imageSrc}
                    alt={current.imageAlt || current.name}
                    loading="lazy"
                    decoding="async"
                    className="size-12 shrink-0 rounded-full object-cover border border-white/20"
                  />
                )}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <p className="font-[family-name:var(--font-heading)] text-lg font-medium leading-tight text-white">
                    {current.name}
                  </p>
                  {current.role && (
                    <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold mt-0.5">
                      {current.role}
                    </p>
                  )}
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          {/* Controls to cycle testimonials */}
          {items.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              {items.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show testimonial from ${item.name}`}
                  onClick={() => setActive(idx)}
                  className={cn(
                    "h-2 transition-all duration-300 rounded-full cursor-pointer",
                    active === idx ? "w-8 bg-accent" : "w-2 bg-white/30 hover:bg-white/60"
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </TerminalNotch>
    </section>
  );
}
