import Reveal from "@/components/kit/Reveal";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";

const PROJECTS_LIST = [
  {
    title: "24/7 Emergency Service & Rapid Response",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-electrician-uses-tablet-near-switchboard-digital-diagnostics_169016-71250.jpg",
    imageAlt: "Woman electrician uses tablet near a switchboard digital diagnostics",
    href: "/contact"
  },
  {
    title: "Commercial Architectural Lighting Retrofit",
    imageSrc: "https://img.b2bpic.net/free-photo/exterior-modern-buildings_1127-3168.jpg",
    imageAlt: "Commercial office building exterior illuminated with modern LED lighting",
    href: "/contact"
  },
  {
    title: "Industrial Main Power Distribution Panel",
    imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-working-electrical-panel-male-electrician-overalls_169016-67091.jpg?_wi=2",
    imageAlt: "Industrial distribution panel installed by electrician",
    href: "/contact"
  },
  {
    title: "Corporate Office Electrical Infrastructure",
    imageSrc: "https://img.b2bpic.net/free-photo/low-angle-modern-architectonical-structure-design_122409-28.jpg?_wi=2",
    imageAlt: "Corporate facility office power cabling and structural wiring",
    href: "/contact"
  },
  {
    title: "Residential 200A Breaker Panel Upgrade",
    imageSrc: "https://img.b2bpic.net/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-52159.jpg?_wi=2",
    imageAlt: "Upgraded residential breaker panel with new contactors and surge protector",
    href: "/contact"
  },
  {
    title: "Retail Complex Emergency Power & Lighting",
    imageSrc: "https://img.b2bpic.net/free-photo/glass-skyscraper-against-blue-sky-view-from-bottom_93675-134915.jpg",
    imageAlt: "Retail center exterior glass facade and lighting",
    href: "/contact"
  },
  {
    title: "High-Voltage Switchboard Diagnostic Inspection",
    imageSrc: "https://img.b2bpic.net/free-photo/man-electrical-working-switchboard-with-fuses-uses-tablet_169016-52856.jpg?_wi=2",
    imageAlt: "Licensed electrician using diagnostic tablet on high voltage switchboard",
    href: "/contact"
  }
];

export default function ProjectsPage() {
  return (
    <div className="pt-24 pb-16">
      <section className="w-[var(--container)] mx-auto py-12">
        <div className="max-w-3xl mb-12">
          <Reveal variant="up">
            <span className="font-mono text-xs uppercase tracking-wider text-[#F26522] font-bold font-mono">High Power Electric Services Group • Est. 1991</span>
            <h1 className="text-[length:var(--text-h1)] font-bold text-foreground mt-2 mb-4">
              Featured Electrical Contracting Work
            </h1>
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              Explore recent electrical installations, panel upgrades, and commercial power buildouts completed across Miami Lakes and South Florida by <strong className="text-[#0047AB]">High Power</strong> <strong className="text-[#F26522]">Electric</strong> Services Group, established in 1991.
            </p>
          </Reveal>
        </div>

        <GalleryProjectTrack
          title="Recent Projects"
          hoverLabel="View Estimate"
          button={{
            text: "Start Your Project",
            href: "/contact"
          }}
          items={PROJECTS_LIST}
        />
      </section>

      <CtaPlusBand
        label="Let's Build Together"
        title="Have a Commercial or Residential Project in Mind?"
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
