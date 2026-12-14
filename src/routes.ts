export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/commercial-electrical', label: 'Commercial', pageFile: 'CommercialPage' },
  { path: '/residential-electrical', label: 'Residential', pageFile: 'ResidentialPage' },
  { path: '/projects', label: 'Projects', pageFile: 'ProjectsPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
