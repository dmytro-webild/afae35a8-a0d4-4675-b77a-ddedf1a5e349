import Reveal from "@/components/kit/Reveal";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import Media from "@/components/kit/Media";

export default function ResidentialPage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      <section className="w-[var(--container)] mx-auto py-[var(--section-space)]">
        <div className="max-w-3xl mb-12">
          <Reveal variant="up">
            <div className="inline-block bg-[#F26522] text-white px-3 py-1 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-bold uppercase mb-4 rounded tracking-wider">
              High Power Electric Services Group • Est. 1991
            </div>
            <MaskedLineReveal
              tag="h1"
              text="Residential Electrical Solutions for Miami Lakes Homes"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-4"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.5]">
              <strong className="text-[#0047AB]">High Power</strong> <strong className="text-[#F26522]">Electric</strong> Services Group, established in 1991, provides safe, dependable residential electrical services for homeowners across Miami Lakes and South Florida. From main breaker panel upgrades to custom interior lighting and EV charging stations.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="space-y-6 order-2 lg:order-1">
            <Reveal variant="up">
              <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                Protecting Your Family & Powering Modern Comfort
              </h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5] mt-3">
                Older homes across South Florida often struggle with outdated electrical panels and ungrounded wiring. We upgrade your home to modern electrical safety standards with clean, meticulous work.
              </p>
            </Reveal>

            <div className="space-y-4">
              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                  200-Amp Main Breaker Panel Upgrades
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Replace obsolete fuse boxes or crowded 100A panels with clean 200A or 400A service, eliminating dangerous overheating risks.
                </p>
              </div>

              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                  Level 2 EV Charger Installation
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Dedicated 240V high-speed charging circuits for Tesla, Rivian, Ford, and all electric vehicles installed in your garage or driveway.
                </p>
              </div>

              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                  Whole-Home Surge Protection
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Guard sensitive electronics, smart TVs, and home appliances against South Florida lightning strikes and grid surges.
                </p>
              </div>

              <div className="kit-card p-5 bg-card rounded-[var(--radius-card)] border border-border">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                    Smart Home Automation & Generator Interlocks
                  </h3>
                  <span className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-bold px-2 py-0.5 rounded bg-accent/20 text-accent uppercase">
                    *Unconfirmed Service*
                  </span>
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                  Installation of portable generator manual transfer switches and smart switches. Subject to owner verification.
                </p>
              </div>
            </div>
          </div>

          <Reveal variant="fade" className="kit-card rounded-[var(--radius-card)] overflow-hidden border border-border shadow-xs order-1 lg:order-2 sticky top-28">
            <Media
              src="https://img.b2bpic.net/free-photo/man-electrical-technician-working-switchboard-with-fuses_169016-24224.jpg"
              alt="Electrician upgrading residential electrical main panel"
              className="w-full h-[480px] object-cover"
            />
          </Reveal>
        </div>

        {/* Homeowner Service List */}
        <div className="my-16 kit-card bg-card border border-border rounded-[var(--radius-card)] p-8 lg:p-12">
          <Reveal variant="up">
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-8">
              Full Spectrum Residential Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                    Recessed Can & Accent LED Lighting
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                    Clean, energy-efficient dimmable LED lighting retrofits for kitchens, living rooms, and bedrooms.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                    Ceiling Fan & Heavy Fixture Mounting
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                    Safely braced ceiling fan boxes, chandeliers, and high-ceiling pendant light installations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                    GFCI & AFCI Safety Outlet Upgrades
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                    Code-required Arc Fault and Ground Fault interrupter outlets for bathrooms, kitchens, and outdoors.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground">
                    Landscape & Patio Lighting
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-[1.5]">
                    Low-voltage exterior pathway lights, tree uplighting, and weatherproof outdoor outlets.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaPlusBand
        label="Residential Estimate"
        title="Schedule Your Home Electrical Consultation"
        primaryButton={{
          text: "Request Estimate",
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
