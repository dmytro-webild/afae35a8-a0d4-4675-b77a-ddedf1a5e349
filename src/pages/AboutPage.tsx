import Reveal from "@/components/kit/Reveal";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import Media from "@/components/kit/Media";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      <section className="w-[var(--container)] mx-auto py-[var(--section-space)]">
        <div className="max-w-3xl">
          <Reveal variant="up">
            <div className="inline-block bg-[#0047AB] text-white px-3 py-1 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-bold tracking-wider uppercase mb-4 rounded">
              Established in 1991
            </div>
            <MaskedLineReveal
              tag="h1"
              text="High Power Electric Services Group"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-extrabold leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-6"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.5] mb-8">
              <strong className="text-[#0047AB]">High Power</strong> <strong className="text-[#F26522]">Electric</strong> Services Group, established in 1991, is a premier full-service electrical contracting firm based in Miami Lakes, Florida. Managed by Jesus Colina, our team brings over three decades of technical mastery, uncompromising safety standards, and reliable electrical solutions to residential and commercial clients across South Florida.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-12 items-stretch">
          <Reveal variant="fade" className="kit-card bg-card rounded-[var(--radius-card)] overflow-hidden border border-border shadow-xs flex items-center justify-center">
            <Media
              src="https://img.b2bpic.net/free-photo/panning-shot-armed-forces-headquarters-used-tracking-rockets_482257-124822.jpg"
              alt="Panning shot of armed forces headquarters used for tracking rockets"
              className="w-full h-full min-h-[380px] object-cover"
            />
          </Reveal>

          <div className="space-y-6 flex flex-col justify-between">
            <Reveal variant="up" delay={0.1}>
              <div className="kit-card bg-card p-6 rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Licensed & Insured Contractor
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                  Operating under Florida State Electrical License <strong className="text-foreground">EC13006261</strong>. We adhere strictly to National Electrical Code (NEC) guidelines and local South Florida building requirements.
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.2}>
              <div className="kit-card bg-card p-6 rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Local South Florida Roots
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                  Headquartered at 16818 NW 91st Ct, Miami Lakes, FL 33018, we take pride in supporting our local neighborhood and surrounding commercial hubs with fast, responsive service.
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.3}>
              <div className="kit-card bg-card p-6 rounded-[var(--radius-card)] border border-border">
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Residential & Commercial Focus
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                  From main breaker panel upgrades and EV charger installations in single-family homes to full-scale power distribution in retail spaces and offices.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="my-16 kit-card bg-card border border-border rounded-[var(--radius-card)] p-8 lg:p-12">
          <Reveal variant="up">
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-8">
              Our Leadership & Commitment
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Direct Owner Access
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                  Every project is overseen with direct contact with Jesus Colina, ensuring clear communication, prompt updates, and transparent project estimates.
                </p>
              </div>
              <div>
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Unwavering Safety
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                  Safety is our paramount priority. We execute detailed diagnostic checks and thermal load assessments to protect your property from electrical hazards.
                </p>
              </div>
              <div>
                <h3 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mb-2">
                  Modern Technology
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                  Equipped for modern electrical demands, including high-amp panel upgrades, dedicated sub-panels, smart building controls, and surge protection.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaPlusBand
        label="Get in Touch"
        title="Ready to Start Your Electrical Project?"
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
