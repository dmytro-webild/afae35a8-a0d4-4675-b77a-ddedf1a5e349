"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BrandLogo from "@/components/ui/BrandLogo";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  name: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("name-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ name, onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);

  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      gsap
        .timeline({ delay: 0.2, defaults: { ease: EASE }, onComplete: finish })
        .fromTo("[data-panel]", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0)
        .fromTo("[data-name]", { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, 0.45)
        .set("[data-cover]", { autoAlpha: 0 })
        .to("[data-name]", { yPercent: -110, duration: 0.7 }, "+=0.6")
        .to("[data-panel]", { yPercent: -100, duration: 1 }, "<0.15");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label={`Loading ${name}`} className={cn("fixed inset-0 z-[100] overflow-clip", className)}>
      <div data-cover className="absolute inset-0 bg-background" />
      <div data-panel aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F19] px-5 text-white">
        <div className="overflow-hidden max-w-[90vw] text-center">
          <div data-name className="flex flex-col items-center justify-center gap-4 py-2">
            <div className="rounded-2xl bg-white px-8 py-5 shadow-2xl border border-white/20">
              <BrandLogo className="h-14 sm:h-20 md:h-24 w-auto max-w-[85vw]" />
            </div>
            <span className="block text-xs sm:text-sm font-mono tracking-[0.25em] text-white/90 font-semibold uppercase">
              SERVICES GROUP • EST. 1991 • LIC #EC13006261
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;
