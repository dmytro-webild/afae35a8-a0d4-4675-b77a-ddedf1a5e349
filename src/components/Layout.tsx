import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="High Power Electric"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Projects",
              href: "#gallery"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Request Estimate",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Professional residential and commercial electrical contracting solutions in Miami Lakes and South Florida. License EC13006261."
          primaryButton={{
            text: "Request Estimate",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Projects",
                  href: "#gallery"
                },
                {
                  text: "Featured Work",
                  href: "#cta"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "16818 NW 91st Ct, Miami Lakes, FL 33018",
                  href: "#contact"
                },
                {
                  text: "(305) 775-4516",
                  href: "tel:13006261"
                },
                {
                  text: "jcolina@hpowerelectric.com",
                  href: "mailto:jcolina@hpowerelectric.com"
                }
              ]
            }
          ]}
          wordmark="High Power Electric"
          city="Miami Lakes, FL"
          timeZone="America/New_York"
          copyright="©2026 High Power Electric, LLC. All rights reserved."
        />
      </footer>
    </div>
  );
}
