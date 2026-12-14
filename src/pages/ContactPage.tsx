import Reveal from "@/components/kit/Reveal";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";

export default function ContactPage() {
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
              text="Request an Estimate or Get in Touch"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-4"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.5]">
              We welcome inquiries for residential electrical repairs, main panel upgrades, and commercial power contracting projects across Miami Lakes and South Florida. Serving clients with excellence since 1991.
            </p>
          </Reveal>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Reveal variant="up" delay={0.1}>
            <div className="kit-card bg-card p-6 rounded-[var(--radius-card)] border border-border h-full flex flex-col justify-between">
              <div>
                <span className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] uppercase text-accent font-bold">
                  Call Us
                </span>
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mt-1 mb-2">
                  Phone
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mb-4 leading-[1.5]">
                  Direct line for project estimates and emergency inquiries.
                </p>
              </div>
              <a
                href="tel:3057754516"
                className="inline-flex items-center gap-2 text-foreground font-[family-name:var(--font-heading)] font-bold text-lg hover:text-accent transition-colors"
              >
                <svg className="w-5 h-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (305) 775-4516
              </a>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <div className="kit-card bg-card p-6 rounded-[var(--radius-card)] border border-border h-full flex flex-col justify-between">
              <div>
                <span className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] uppercase text-accent font-bold">
                  Email Us
                </span>
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mt-1 mb-2">
                  Email
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mb-4 leading-[1.5]">
                  Send project specifications or architectural blueprints.
                </p>
              </div>
              <a
                href="mailto:jcolina@hpowerelectric.com"
                className="inline-flex items-center gap-2 text-foreground font-[family-name:var(--font-heading)] font-bold text-sm md:text-base hover:text-accent transition-colors break-all"
              >
                <svg className="w-5 h-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                jcolina@hpowerelectric.com
              </a>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.3}>
            <div className="kit-card bg-card p-6 rounded-[var(--radius-card)] border border-border h-full flex flex-col justify-between">
              <div>
                <span className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] uppercase text-accent font-bold">
                  Location
                </span>
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground mt-1 mb-2">
                  Office Address
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mb-2 leading-[1.5]">
                  16818 NW 91st Ct<br />Miami Lakes, FL 33018
                </p>
              </div>
              <div className="text-[length:var(--text-label)] font-[family-name:var(--font-label)] text-muted-foreground border-t border-border pt-3">
                Contact: Jesus Colina<br />
                License: EC13006261
              </div>
            </div>
          </Reveal>
        </div>

        {/* Contact Form Window */}
        <ContactColumnWindow
          title="Send an Estimate Request"
          submitText="Submit Request"
          successText="Thank you. We will review your request and reply promptly."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-architect-looking-white-paper-clipboard_23-2147842933.jpg?_wi=1",
              imageAlt: "Male architect looking at white paper on clipboard"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-railroad-worker-standing-by-train-freight-car_342744-774.jpg",
              imageAlt: "Portrait of railroad worker standing by train freight car"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mid-adult-manager-car-mechanic-analyzing-data-while-going-trough-reports-auto-repair-shop_637285-7572.jpg",
              imageAlt: "Mid adult manager and car mechanic analyzing data while going trough reports in auto repair shop"
            }
          ]}
          sendingText="Sending request..."
          errorText="Unable to send. Please call (305) 775-4516."
          labels={{
            name: "Full Name",
            company: "Property Type / Location",
            email: "Email Address",
            message: "Project Description & Preferred Timeline"
          }}
          className="pt-0 pb-0"
        />

        <div className="mt-16">
          <FaqGlyphRows
            label="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers about working with High Power Electric Services Group established in 1991 in South Florida."
            button={{
              text: "Call (305) 775-4516",
              href: "tel:3057754516"
            }}
            items={[
              {
                title: "Are you fully licensed and insured?",
                description: "Yes, High Power Electric Services Group holds Florida Electrical License EC13006261 and maintains full liability and workers' compensation coverage."
              },
              {
                title: "What is your main service area?",
                description: "We are based in Miami Lakes (33018) and serve residential and commercial clients across Miami-Dade and Broward counties."
              },
              {
                title: "How quickly can I get an estimate?",
                description: "Most initial estimates are reviewed and provided within 24 to 48 hours after receiving your project details."
              },
              {
                title: "Who will oversee my electrical project?",
                description: "Jesus Colina manages operations and oversees projects to ensure quality craftsmanship and compliance."
              }
            ]}
            className="pt-0 pb-0"
          />
        </div>
      </section>
    </div>
  );
}
