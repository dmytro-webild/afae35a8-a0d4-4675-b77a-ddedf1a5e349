import Reveal from "@/components/kit/Reveal";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";

const ALL_SERVICES = [
  {
    title: "Electrical Installations",
    description: "Complete wiring and electrical fixture installations for new builds, additions, and property upgrades.",
    facts: [
      "Main breaker panels & subpanel installation",
      "Interior, exterior & recessed LED lighting",
      "Dedicated circuits for high-power equipment"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67983.jpg?_wi=2",
    imageAlt: "Electrician performing electrical installations in switchboard",
    href: "/contact"
  },
  {
    title: "Repairs & Maintenance",
    description: "Prompt, safe repair of faulty wiring, damaged outlets, tripped breakers, and power fluctuations.",
    facts: [
      "Circuit breaker testing & replacement",
      "Faulty outlet and switch repairs",
      "Emergency power diagnostics"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/electrician-adjusts-switchboard-tool-work-cable-connection_169016-68424.jpg?_wi=2",
    imageAlt: "Electrician adjusting switchboard wiring and cables",
    href: "/contact"
  },
  {
    title: "Troubleshooting & Diagnostics",
    description: "Advanced diagnostic testing to locate hidden electrical faults, power surges, and thermal hotspots.",
    facts: [
      "Thermal infrared panel inspections",
      "Intermittent load drop investigation",
      "Short circuit & grounding fault isolation"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/man-electrical-working-switchboard-with-fuses-uses-tablet_169016-52856.jpg?_wi=3",
    imageAlt: "Electrician diagnosing switchboard electrical faults",
    href: "/contact"
  },
  {
    title: "Electrical Panel Upgrades",
    description: "Modernize outdated 100-amp panels to 200+ amp heavy-up capacity to support high-draw appliances.",
    facts: [
      "200A & 400A service entry upgrades",
      "Whole-building surge protection",
      "Subpanel additions for EV chargers & HVAC"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-52159.jpg?_wi=3",
    imageAlt: "Closeup of circuit breaker panel and contactors",
    href: "/contact"
  },
  {
    title: "Commercial Electrical Contracting",
    description: "Tailored power infrastructure for retail spaces, corporate offices, warehouses, and industrial facilities.",
    facts: [
      "3-phase distribution panel installations",
      "Commercial conduit & cable tray routing",
      "Emergency lighting & exit sign compliance"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-working-electrical-panel-male-electrician-overalls_169016-67091.jpg?_wi=3",
    imageAlt: "Electrician working on commercial high capacity electrical panel",
    href: "/commercial-electrical"
  },
  {
    title: "Residential Electrical Services",
    description: "Comprehensive home electrical services designed to protect your family and enhance comfort.",
    facts: [
      "Whole-home rewiring & safety audits",
      "Level 2 EV charger station wiring",
      "Landscape & architectural lighting design"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/man-electrical-technician-working-switchboard-with-fuses_169016-24224.jpg?_wi=3",
    imageAlt: "Technician installing residential electrical panel",
    href: "/residential-electrical"
  },
  {
    title: "New Construction Wiring",
    description: "Full electrical design and rough-in wiring for custom home builds, commercial developments, and remodels.",
    facts: [
      "Complete rough-in and finish wiring",
      "Permit filing & Miami-Dade inspection prep",
      "Smart load calculation and energy efficiency"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-working-with-drill_23-2149366711.jpg?_wi=2",
    imageAlt: "Construction worker drilling conduit channel",
    href: "/contact"
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      <section className="w-[var(--container)] mx-auto py-[var(--section-space)]">
        <div className="max-w-3xl mb-12">
          <Reveal variant="up">
            <div className="inline-block bg-[#0047AB] text-white px-3 py-1 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-bold uppercase mb-4 rounded tracking-wider">
              High Power Electric Services Group • Est. 1991
            </div>
            <MaskedLineReveal
              tag="h1"
              text="Comprehensive Electrical Solutions"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-4"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.5]">
              <strong className="text-[#0047AB]">High Power</strong> <strong className="text-[#F26522]">Electric</strong> Services Group, established in 1991, delivers licensed, high-precision electrical contracting services across South Florida. From complex commercial distribution panels to residential panel upgrades and emergency troubleshooting.
            </p>
          </Reveal>
        </div>

        <div className="mb-12 p-5 rounded-[var(--radius-card)] bg-accent/10 border border-accent/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start md:items-center gap-3">
            <span className="inline-block px-3 py-1 rounded-full text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-bold bg-accent text-accent-foreground uppercase shrink-0">
              Notice
            </span>
            <p className="text-[length:var(--text-small)] text-foreground leading-[1.4]">
              Some specialized service packages below are marked as <span className="font-semibold text-accent">*Unconfirmed service - Subject to owner confirmation*</span> pending final project scope review with Jesus Colina.
            </p>
          </div>
          <a
            href="tel:3057754516"
            className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-bold uppercase tracking-wider text-accent hover:underline whitespace-nowrap shrink-0"
          >
            Call (305) 775-4516
          </a>
        </div>

        <ServicesIndustryTiles
          title="Our Electrical Capabilities"
          linkText="Request Service Estimate"
          items={ALL_SERVICES}
          className="pt-0"
        />
      </section>

      <CtaPlusBand
        label="Schedule Service"
        title="Need Specialized Electrical Assistance?"
        primaryButton={{
          text: "Request an Estimate",
          href: "/contact"
        }}
        secondaryButton={{
          text: "Call (305) 775-4516",
          href: "tel:3057754516"
        }}
      />
    </div>
  );
}
