import Reveal from "@/components/kit/Reveal";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import Media from "@/components/kit/Media";

export default function CommercialPage() {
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
              text="Commercial Electrical Systems & Contracting"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-4"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.5]">
              <strong className="text-[#0047AB]">High Power</strong> <strong className="text-[#F26522]">Electric</strong> Services Group, established in 1991, delivers reliable, code-compliant commercial electrical contracting for corporate offices, retail centers, warehouses, and industrial properties throughout Miami Lakes and South Florida.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <Reveal variant="fade" className="kit-card rounded-[var(--radius-card)] overflow-hidden border border-border shadow-xs sticky top-28">
            <Media
              src="https://img.b2bpic.net/free-photo/male-electrician-working-electrical-panel-male-electrician-overalls_169016-67091.jpg"
              alt="Commercial high voltage electrical distribution panel installation"
              className="w-full h-[480px] object-cover"
            />
          </Reveal>

          <div className="space-y-6">
            <Reveal variant="up">
              <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                Robust Power Infrastructure for Businesses
              </h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5] mt-3">
                Commercial facilities demand steady, high-efficiency power distribution. Managed by licensed contractor Jesus Colina, High Power Electric provides full commercial service entry, 3-phase panel installations, and tailored circuit routing.
              </p>
            </Reveal>

            <div className="space-y-4">
              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                  3-Phase Service Entry & Distribution
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  High-capacity main distribution panels, transformers, and sub-metering setups engineered for commercial demand.
                </p>
              </div>

              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                  Commercial LED Lighting & Energy Controls
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Energy-saving interior office troffers, warehouse high-bay lighting, and exterior security LED illumination.
                </p>
              </div>

              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                  Emergency & Exit Illumination Compliance
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Installation and testing of emergency battery backup units, illuminated exit signs, and Life Safety Code compliance.
                </p>
              </div>

              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                    Commercial Dedicated Equipment Feeders
                  </h3>
                  <span className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-bold px-2 py-0.5 rounded bg-accent/20 text-accent uppercase">
                    *Unconfirmed Service*
                  </span>
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Direct high-voltage lines for HVAC chillers, commercial refrigeration, machine shop equipment, and server racks. Subject to owner verification.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Commercial Highlights Grid */}
        <div className="my-16">
          <Reveal variant="up">
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-8 text-center">
              Why Commercial Property Owners Choose Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="kit-card bg-card p-8 rounded-[var(--radius-card)] border border-border">
                <div className="w-12 h-12 rounded-[var(--radius-card)] bg-accent/10 flex items-center justify-center text-accent font-[family-name:var(--font-label)] font-bold text-xl mb-4">
                  01
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Permit & Code Expertise
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                  We handle Miami-Dade and Broward municipal permit filings, code calculations, and official city inspection sign-offs.
                </p>
              </div>

              <div className="kit-card bg-card p-8 rounded-[var(--radius-card)] border border-border">
                <div className="w-12 h-12 rounded-[var(--radius-card)] bg-accent/10 flex items-center justify-center text-accent font-[family-name:var(--font-label)] font-bold text-xl mb-4">
                  02
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Minimal Business Downtime
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                  Scheduled off-hours work and phased cutovers ensure your daily business operations remain active during upgrades.
                </p>
              </div>

              <div className="kit-card bg-card p-8 rounded-[var(--radius-card)] border border-border">
                <div className="w-12 h-12 rounded-[var(--radius-card)] bg-accent/10 flex items-center justify-center text-accent font-[family-name:var(--font-label)] font-bold text-xl mb-4">
                  03
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Florida License EC13006261
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                  Fully licensed electrical contractor status giving commercial general contractors and building owners total peace of mind.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaPlusBand
        label="Commercial Estimate"
        title="Discuss Your Commercial Electrical Buildout"
        primaryButton={{
          text: "Request Commercial Quote",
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
