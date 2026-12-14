import Reveal from "@/components/kit/Reveal";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";

const PROJECTS_LIST = [
  {
    title: "24/7 Emergency Service & Rapid Response",
    imageSrc: "https://img.b2bpic.net/free-photo/builder-man-shirt-uniform-looking-smartphone-with-hand-cheek-looking-surprised-front-view_176474-14037.jpg",
    imageAlt: "Builder man in shirt, uniform looking at smartphone with hand on cheek and looking surprised , front view.",
    href: "/contact"
  },
  {
    title: "Commercial Architectural Lighting Retrofit",
    imageSrc: "https://img.b2bpic.net/free-photo/hallway-hotel_23-2149397565.jpg",
    imageAlt: "Hallway of a hotel",
    href: "/contact"
  },
  {
    title: "Industrial Main Power Distribution Panel",
    imageSrc: "https://img.b2bpic.net/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-51919.jpg",
    imageAlt: "Electrical panel with fuses and contactors closeup",
    href: "/contact"
  },
  {
    title: "Corporate Office Electrical Infrastructure",
    imageSrc: "https://img.b2bpic.net/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-23724.jpg",
    imageAlt: "Electrical panel with fuses and contactors closeup",
    href: "/contact"
  },
  {
    title: "Residential 200A Breaker Panel Upgrade",
    imageSrc: "https://img.b2bpic.net/free-photo/selective-focus-greyscale-shot-powerlines-connections-transformer_181624-22485.jpg",
    imageAlt: "Selective Focus Greyscale Shot of Powerlines, Connections, and Transformer",
    href: "/contact"
  },
  {
    title: "Retail Complex Emergency Power & Lighting",
    imageSrc: "https://img.b2bpic.net/free-photo/hallway-building_23-2149397602.jpg",
    imageAlt: "Hallway of a building",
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
