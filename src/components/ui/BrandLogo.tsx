import React from "react";

type BrandLogoProps = {
  className?: string;
  blueColor?: string;
  orangeColor?: string;
  showSubtitle?: boolean;
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "h-8 w-auto",
  blueColor = "var(--primary, #0047AB)",
  orangeColor = "var(--accent, #F26522)",
  showSubtitle = true,
}) => {
  return (
    <svg
      viewBox="0 0 520 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="High Power Electric Services Group Logo"
    >
      {/* Top Sweeping Arc in Primary Blue */}
      <path
        d="M 130 38 C 210 14, 380 4, 480 32 C 495 36, 485 52, 455 72 C 435 85, 428 88, 426 82 C 442 62, 452 42, 435 32 C 375 16, 220 25, 130 38 Z"
        fill={blueColor}
      />

      {/* Main Text: HY (Blue) */}
      <text
        x="15"
        y="78"
        fontFamily="sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="64"
        fill={blueColor}
        letterSpacing="-1"
      >
        HY
      </text>

      {/* Main Text: P (Orange) */}
      <text
        x="122"
        y="78"
        fontFamily="sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="64"
        fill={orangeColor}
        letterSpacing="-1"
      >
        P
      </text>

      {/* Center Circular Emblem with Power Grid Dots & SINCE 1991 */}
      <g transform="translate(208, 52)">
        {/* Blue Background Circle */}
        <circle cx="0" cy="0" r="28" fill={blueColor} />

        {/* Electrical Dot Grid Array (White) */}
        <g fill="#FFFFFF">
          <circle cx="-12" cy="-14" r="1.8" />
          <circle cx="-4" cy="-14" r="1.8" />
          <circle cx="4" cy="-14" r="1.8" />
          <circle cx="12" cy="-14" r="1.8" />

          <circle cx="-16" cy="-7" r="1.8" />
          <circle cx="-8" cy="-7" r="1.8" />
          <circle cx="0" cy="-7" r="1.8" />
          <circle cx="8" cy="-7" r="1.8" />
          <circle cx="16" cy="-7" r="1.8" />

          <circle cx="-16" cy="0" r="1.8" />
          <circle cx="-8" cy="0" r="1.8" />
          <circle cx="0" cy="0" r="1.8" />
          <circle cx="8" cy="0" r="1.8" />
          <circle cx="16" cy="0" r="1.8" />

          <circle cx="-12" cy="7" r="1.8" />
          <circle cx="-4" cy="7" r="1.8" />
          <circle cx="4" cy="7" r="1.8" />
          <circle cx="12" cy="7" r="1.8" />
        </g>

        {/* Arc Path for "SINCE 1991" text inside circle */}
        <defs>
          <path id="sinceArcPath" d="M -21 15 A 21 21 0 0 0 21 15" />
        </defs>
        <text fontSize="6.5" fontWeight="bold" fill="#FFFFFF" letterSpacing="0.8">
          <textPath href="#sinceArcPath" startOffset="50%" textAnchor="middle">
            SINCE 1991
          </textPath>
        </text>
      </g>

      {/* Main Text: WER (Orange) */}
      <text
        x="245"
        y="78"
        fontFamily="sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="64"
        fill={orangeColor}
        letterSpacing="-1"
      >
        WER
      </text>

      {/* Subtitle: ELECTRICAL SERVICES GROUP (Blue) */}
      {showSubtitle && (
        <text
          x="18"
          y="110"
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="18.5"
          fill={blueColor}
          letterSpacing="4.8"
        >
          ELECTRICAL SERVICES GROUP
        </text>
      )}
    </svg>
  );
};

export default BrandLogo;
