import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <NameWipeLoader name="High Power Electric Services Group" />
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="High Power Electric Services Group"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797247488822-jluk4y40.jpg"
          navItems={[
            {
              name: "Home",
              href: "/"
            },
            {
              name: "About",
              href: "/about"
            },
            {
              name: "Services",
              href: "/services"
            },
            {
              name: "Commercial",
              href: "/commercial-electrical"
            },
            {
              name: "Residential",
              href: "/residential-electrical"
            },
            {
              name: "Projects",
              href: "/projects"
            },
            {
              name: "Contact",
              href: "/contact"
            }
          ]}
          primaryButton={{
            text: "Request Estimate",
            href: "/contact"
          }}
          introDelay={0.2}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="High Power Electric Services Group established in 1991. Professional residential and commercial electrical contracting solutions in Miami Lakes and South Florida. License EC13006261."
          primaryButton={{
            text: "Request Estimate",
            href: "/contact"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797247488822-jluk4y40.jpg"
          columns={[
            {
              title: "Pages",
              links: [
                {
                  text: "Home",
                  href: "/"
                },
                {
                  text: "About Us",
                  href: "/about"
                },
                {
                  text: "Services Overview",
                  href: "/services"
                },
                {
                  text: "Commercial Electrical",
                  href: "/commercial-electrical"
                },
                {
                  text: "Residential Electrical",
                  href: "/residential-electrical"
                },
                {
                  text: "Project Gallery",
                  href: "/projects"
                },
                {
                  text: "Contact Us",
                  href: "/contact"
                }
              ]
            },
            {
              title: "Contact Info",
              links: [
                {
                  text: "16818 NW 91st Ct, Miami Lakes, FL 33018",
                  href: "/contact"
                },
                {
                  text: "(305) 775-4516",
                  href: "tel:3057754516"
                },
                {
                  text: "jcolina@hpowerelectric.com",
                  href: "mailto:jcolina@hpowerelectric.com"
                },
                {
                  text: "Contact: Jesus Colina",
                  href: "/contact"
                },
                {
                  text: "License: EC13006261",
                  href: "/about"
                }
              ]
            }
          ]}
          wordmark="High Power Electric Services Group"
          city="Miami Lakes, FL"
          timeZone="America/New_York"
          copyright="©2026 High Power Electric Services Group. All rights reserved. Established in 1991."
        />
      </footer>
    </div>
  );
}
