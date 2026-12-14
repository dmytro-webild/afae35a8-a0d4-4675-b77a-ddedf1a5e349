"use client";

import { useEffect, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import BrandLogo from "@/components/ui/BrandLogo";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href?: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterLimeWordmarkProps = {
  description?: string;
  primaryButton?: { text: string; href?: string };
  columns?: FooterColumn[];
  wordmark?: string;
  logoSrc?: string;
  city?: string;
  timeZone?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  {
    title: "Pages",
    links: [
      { text: "Home", href: "/" },
      { text: "About Us", href: "/about" },
      { text: "Services Overview", href: "/services" },
      { text: "Commercial Electrical", href: "/commercial-electrical" },
      { text: "Residential Electrical", href: "/residential-electrical" },
      { text: "Project Gallery", href: "/projects" },
      { text: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Contact Info",
    links: [
      { text: "16818 NW 91st Ct, Miami Lakes, FL 33018", href: "/contact" },
      { text: "(305) 775-4516", href: "tel:3057754516" },
      { text: "jcolina@hpowerelectric.com", href: "mailto:jcolina@hpowerelectric.com" },
      { text: "Contact: Jesus Colina", href: "/contact" },
      { text: "License: EC13006261", href: "/about" },
    ],
  },
];

const formatTime = (timeZone: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
  }
};

export default function FooterLimeWordmark({
  description = "Professional residential and commercial electrical contracting solutions in Miami Lakes and South Florida. License EC13006261.",
  primaryButton = { text: "Request Estimate", href: "/contact" },
  columns = defaultColumns,
  wordmark = "High Power Electric Services Group",
  logoSrc = "https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797247488822-jluk4y40.jpg",
  city = "Miami Lakes, FL",
  timeZone = "America/New_York",
  copyright = "©2026 High Power Electric Services Group. All rights reserved. Established in 1991.",
  ariaLabel,
  className,
}: FooterLimeWordmarkProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative z-[2] text-deep-foreground", className)}>
      <TerminalNotch top={{ from: 1, to: -1 }} className="overflow-hidden bg-[#0B0F19]">
        <div className="mx-auto w-[var(--container)] pb-12 pt-24 lg:pt-32">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Brand & Description */}
            <div className="flex flex-col items-start gap-6 lg:col-span-5">
              <a href="/" className="flex flex-col items-start gap-3">
                <div className="flex items-center rounded-lg bg-white p-2.5 shadow-md border border-white/20 transition-transform duration-300 hover:scale-[1.02]">
                  {logoSrc && logoSrc !== "https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797247488822-jluk4y40.jpg" ? (
                    <img src={logoSrc} alt="High Power Electric Services Group Est. 1991" className="h-[2.8rem] w-auto max-w-[16rem] object-contain" />
                  ) : (
                    <BrandLogo className="h-[2.8rem] w-auto max-w-[16rem]" />
                  )}
                </div>
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-2xl lg:text-3xl font-extrabold leading-tight tracking-tight text-white">
                    <span className="text-[#0047AB]">High Power</span>{" "}
                    <span className="text-[#F26522]">Electric</span>
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70 font-semibold mt-1">
                    Services Group • Est. 1991
                  </p>
                </div>
              </a>
              {description && (
                <p className="max-w-[22rem] font-[family-name:var(--font-body)] text-sm leading-relaxed text-white/70">
                  {description}
                </p>
              )}
              {primaryButton && (
                <a href={primaryButton.href || "/contact"} className="btn-primary min-h-[3rem] px-8 tracking-[0.125rem]">
                  <p className="btn-label">{primaryButton.text}</p>
                </a>
              )}
            </div>

            {/* Right Columns: Links */}
            {columns.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:col-span-7">
                {columns.map((column, i) => (
                  <nav key={`${i}-${column.title}`} aria-label={column.title} className="flex flex-col gap-4">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      {column.title}
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {column.links.map((link, j) => (
                        <li key={`${j}-${link.text}`}>
                          <a
                            href={link.href || "#"}
                            className="font-[family-name:var(--font-body)] text-sm text-white/80 transition-colors hover:text-accent"
                          >
                            {link.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>
            )}
          </div>

          {/* Big Wordmark Banner */}
          <div className="mt-16 border-t border-white/10 pt-8 flex flex-col gap-6">
            <p className="font-[family-name:var(--font-heading)] text-[clamp(2rem,6vw,5.5rem)] font-normal leading-none tracking-tight text-white/10 select-none">
              {wordmark}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between font-mono text-xs uppercase tracking-wider text-white/50">
              {city && (
                <p className="tabular-nums">
                  {city}: <span className="text-accent">{time}</span>
                </p>
              )}
              {copyright && <p>{copyright}</p>}
            </div>
          </div>
        </div>
      </TerminalNotch>
    </footer>
  );
}
