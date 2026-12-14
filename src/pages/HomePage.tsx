import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Powering Projects. Connecting Possibilities."
          description="High Power Electric Services Group established in 1991. Professional electrical contracting solutions for residential and commercial projects in South Florida. License EC13006261."
          primaryButton={{
            text: "Request an Estimate",
            href: "/contact"
          }}
          secondaryButton={{
            text: "Call Now",
            href: "tel:3057754516"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/male-architect-looking-white-paper-clipboard_23-2147842933.jpg?_wi=2"
          imageAlt="Male architect looking at white paper on clipboard"
          introDelay={0.5}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Comprehensive Electrical Solutions"
          linkText="Request Quote"
          items={[
            {
              title: "Electrical Installations",
              description: "Seamless panel, fixture, and wiring installation services.",
              facts: [
                "Main panel and subpanel wiring",
                "Interior and exterior lighting",
                "Code compliant installation"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/male-architect-looking-white-paper-clipboard_23-2147842933.jpg?_wi=3",
              imageAlt: "Male architect looking at white paper on clipboard",
              href: "#contact"
            },
            {
              title: "Repairs & Diagnostics",
              description: "Rapid electrical troubleshooting and prompt repairs.",
              facts: [
                "Circuit breaker troubleshooting",
                "Fault location and repair",
                "Emergency electrical response"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/electrician-working-switchboard-with-electrical-connection-cable-copy-space_169016-52810.jpg?_wi=1",
              imageAlt: "Electrician working in switchboard with electrical connection cable copy space",
              href: "#contact"
            },
            {
              title: "New Construction",
              description: "Full electrical design and wiring for new builds.",
              facts: [
                "Complete rough-in wiring",
                "Commercial and residential",
                "Permit compliance inspection"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/electrician-working-panel-wiring-installation-tool-hand_169016-68226.jpg",
              imageAlt: "Electrician working in panel wiring installation tool in hand",
              href: "#contact"
            },
            {
              title: "System Upgrades",
              description: "Electrical panel upgrades and capacity expansions.",
              facts: [
                "200 amp panel upgrades",
                "EV charger installation",
                "Surge protection systems"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-working-switchboard-male-electrician-overalls-working-with-electricity_169016-66706.jpg",
              imageAlt: "Male electrician working in switchboard male electrician in overalls working with electricity",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Featured Electrical Work"
          hoverLabel="View Details"
          button={{
            text: "Request Estimate",
            href: "#contact"
          }}
          items={[
            {
              title: "Emergency Electrical & Rapid Dispatch",
              imageSrc: "https://img.b2bpic.net/free-photo/electrician-working-switchboard-with-electrical-connection-cable-copy-space_169016-52810.jpg?_wi=2",
              imageAlt: "Electrician working in switchboard with electrical connection cable copy space",
              href: "#contact"
            },
            {
              title: "Commercial Lighting Upgrade",
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-perspective-waiting-room_122409-38.jpg",
              imageAlt: "Low angle perspective of waiting room",
              href: "#contact"
            },
            {
              title: "Industrial Distribution Panel",
              imageSrc: "https://img.b2bpic.net/free-photo/man-electrical-technician-working-switchboard-with-fuses-installation-connection-electrical-equipment-close-up_169016-5074.jpg",
              imageAlt: "Man, an electrical technician working in a switchboard with fuses. Installation and connection of electrical equipment. ",
              href: "#contact"
            },
            {
              title: "Office Power Infrastructure",
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-modern-architectonical-structure-design_122409-28.jpg?_wi=1",
              imageAlt: "Low angle modern architectonical structure design",
              href: "#contact"
            },
            {
              title: "Circuit Breaker Retrofit",
              imageSrc: "https://img.b2bpic.net/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-52159.jpg?_wi=1",
              imageAlt: "Electrical panel with fuses and contactors closeup",
              href: "#contact"
            },
            {
              title: "High Voltage Service Panel",
              imageSrc: "https://img.b2bpic.net/free-photo/man-electrical-working-switchboard-with-fuses-uses-tablet_169016-52856.jpg?_wi=1",
              imageAlt: "Man an electrical working in a switchboard with fuses uses a tablet",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-1" data-section="cta">
        <CtaPlusBand
          label="Projects"
          title="Our Professional Work"
          primaryButton={{
            text: "Request Estimate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Gallery",
            href: "#gallery"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="Trusted by South Florida Clients"
          description="What local property owners say about working with our electrical team."
          items={[
            {
              name: "Megan Morales",
              role: "Homeowner, Miami Lakes",
              quote: "High Power Electric updated our main panel quickly and neatly. Professional team and clear communication throughout.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-coffee-cup-cabin_53876-96615.jpg?_wi=2",
              imageAlt: "Woman with a coffee cup in a cabin"
            },
            {
              name: "Callum Henderson",
              role: "Commercial Manager",
              quote: "Their commercial electrical wiring for our building expansion was executed on schedule with outstanding precision.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-businessman-using-laptop-restaurant_23-2147956341.jpg?_wi=2",
              imageAlt: "Smiling businessman using laptop in restaurant"
            },
            {
              name: "Lauren Okafor",
              role: "Retail Property Owner",
              quote: "They diagnosed our lighting circuit issue fast and resolved it without disrupting our daily store hours.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-asian-woman-holds-cup-coffee-prepare-drinks-clients-cafe-working-s_1258-138290.jpg?_wi=2",
              imageAlt: "Portrait of smiling asian woman holds cup of coffee prepare drinks for clients in cafe working and s"
            },
            {
              name: "Liam Turner",
              role: "Facility Director",
              quote: "Solid technical work on our distribution panels. High Power Electric is our go-to team in South Florida.",
              imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-working-switchboard-with-fuses_169016-53958.jpg",
              imageAlt: "Male electrician working in a switchboard with fuses"
            },
            {
              name: "Olivia Patel",
              role: "Residential Client",
              quote: "Excellent service on our dedicated circuit installation. Clean work, prompt timing, and very reliable.",
              imageSrc: "https://img.b2bpic.net/free-photo/mature-male-factory-engineer-female-worker-talking-plant-floor-control-board-machine_74855-16413.jpg",
              imageAlt: "Mature male factory engineer and female worker talking on plant floor at control board of machine"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="FAQ"
          title="Common Questions"
          description="Get answers regarding our electrical contracting services, state licensing, and South Florida service area."
          button={{
            text: "Request Estimate",
            href: "#contact"
          }}
          items={[
            {
              title: "Are you fully licensed and insured?",
              description: "Yes, High Power Electric Services Group (established in 1991) is a professional electrical contractor operating under Florida license EC13006261."
            },
            {
              title: "What areas in South Florida do you serve?",
              description: "We are based in Miami Lakes, FL 33018, and serve residential and commercial clients across the surrounding South Florida region."
            },
            {
              title: "Do you offer emergency electrical services?",
              description: "Please call our main office line at (305) 775-4516 to check current availability for urgent electrical assistance."
            },
            {
              title: "How do I request a project estimate?",
              description: "You can complete our online estimate request form or contact Jesus Colina directly by phone or email at jcolina@hpowerelectric.com."
            },
            {
              title: "Do you handle both commercial and residential projects?",
              description: "Yes, we provide specialized electrical contracting services for both residential properties and commercial facilities."
            },
            {
              title: "What details should I include with my inquiry?",
              description: "Please share your project address, contact information, property type, and a description of the electrical work required."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Request an Estimate"
          submitText="Submit Request"
          successText="Thank you. We will reply with an estimate."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-engineer-uses-tablet-beside-open-switchboard-schematic-screen_169016-71443.jpg",
              imageAlt: "Woman engineer uses tablet beside open switchboard schematic screen"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15633.jpg",
              imageAlt: "Close up on experienced carpenter and his younger employee"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-electrical-engineer-checking-power-system-diagram-near-switchboard-professional-inspection_169016-72348.jpg",
              imageAlt: "Female electrical engineer checking power system diagram near switchboard professional inspection"
            }
          ]}
          sendingText="Sending request..."
          errorText="Unable to send. Please call (305) 775-4516."
          labels={{
            name: "Full Name",
            company: "Project Type or Location",
            email: "Email Address",
            message: "Project Details"
          }}
        />
      </div>
    </>
  );
}
