import dclaPreview from './assets/dcla-landing-page.jpg';
import weddingPreview from './assets/wedding-invitation.jpg';

// Edit portfolio facts here. Keep outcomes and project responsibilities verifiable.
export const profile = {
  name: 'John Clement Rubiato',
  role: 'Software Engineer',
  email: 'jc.rubiato.career@gmail.com',
  github: 'https://github.com/menxio',
  linkedin: 'https://www.linkedin.com/in/clement-rubiato-b76b36252/',
  introduction: 'I have over a year of professional software engineering experience building full-stack business applications, integrating APIs, automating workflows, and supporting production systems.',
  availability: 'Open to software engineering opportunities',
  resumeNote: 'The PDF still lists Sprobe Inc. as current. The experience section reflects my departure.',
  learning: 'I’m exploring practical AI integrations and how they can extend the business workflows I’ve worked on.',
};

export const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export type Project = {
  id: 'dcla' | 'roadsense' | 'wedding' | 'tap-n-ride' | 'appointments';
  title: string;
  context: 'Freelance' | 'College capstone' | 'College project';
  art?: 'road' | 'wedding' | 'transit' | 'appointments';
  featured: boolean;
  status?: string;
  contribution?: { summary: string; details: string[] };
  category: string;
  summary: string;
  description: string;
  stack: string[];
  repository: string;
  website?: { href: string; label: string };
  image?: { src: string; alt: string; width: number; height: number };
  references?: { label: string; href: string }[];
  scope: { title: string; description: string }[];
};

export const projects: Project[] = [
  {
    id: 'dcla', title: 'DCLA Loan Solutions',
    context: 'Freelance', featured: true,
    status: 'Production application',
    website: { href: 'https://dclasolutions.com/', label: 'Visit website' },
    image: {
      src: dclaPreview,
      alt: 'Public DCLA Business Solutions homepage with its lending introduction and contact panel.',
      width: 1440,
      height: 900,
    },
    contribution: {
      summary: 'I built and shipped full-stack workflows for insurance and loan servicing.',
      details: [
        'Built the DCLA RISE insurance workflow for staff to submit, approve, and monitor enrollments and renewals, with printable proof of coverage.',
        'Implemented manager review of collection batches by center and date, and added borrower details and invalid-posting checks to the approval screen.',
        'Added percentage presets for unpaid penalty waivers, with a preview of the amount to waive and the remaining balance.',
      ],
    },
    category: 'Lending operations · Full-stack',
    summary: 'A lending application that staff use to manage collections, repayment approvals, and insurance coverage.',
    description: 'DCLA staff use this system to manage lending and insurance operations. My work spanned React interfaces, NestJS APIs, and PostgreSQL migrations for the staff who record transactions and the managers who review them.',
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Material UI'],
    repository: 'https://github.com/GMCEO-21/DCLA-Loan-Solutions',
    references: [
      { label: 'Insurance enrollment and approval', href: 'https://github.com/GMCEO-21/DCLA-Loan-Solutions/commit/68fa720c6d4a86f71c707086023af63be7458aca' },
      { label: 'Expiry monitoring and renewal', href: 'https://github.com/GMCEO-21/DCLA-Loan-Solutions/commit/ae71692fe3f680a1bd552b09643f311c0ca142b8' },
      { label: 'Collection approvals', href: 'https://github.com/GMCEO-21/DCLA-Loan-Solutions/commit/8091e5e2462bc7214cfd18c31531b937c4fc3f7d' },
      { label: 'Penalty waiver presets', href: 'https://github.com/GMCEO-21/DCLA-Loan-Solutions/commit/025d7700f0a27f3e6b270583bcbc50e0ce4db776' },
    ],
    scope: [
      { title: 'Coverage dates and membership IDs', description: 'I preserved existing RISE membership IDs and coverage dates when staff record existing enrollments from Google Sheets. New coverage uses a 180-day term, and approval saves the coverage change and the request decision in one transaction.' },
      { title: 'Renewal follow-up', description: 'I added an expiry summary, days remaining on each member’s coverage, and a renewal shortcut for eligible staff. Cashiers and loan processors can check coverage, while recorded payment totals are available to managers and administrators.' },
      { title: 'Testing financial workflows', description: 'I added API and React tests for insurance approvals and coverage dates, repayment review, and penalty waiver previews. The waiver API checks the unpaid balance again at confirmation so a stale preview can be refreshed.' },
    ],
  },
  {
    id: 'roadsense', title: 'RoadSense',
    context: 'Freelance', art: 'road', featured: true,
    status: 'Capstone prototype',
    contribution: {
      summary: 'Freelance web and API development for another team’s capstone project.',
      details: ['Connected Laravel real-time notification broadcasts to React notification and table updates.', 'Updated account registration and violation-management API handling.', 'My scope focused on the web application and API; the hardware, IoT, and detection models were handled separately.'],
    },
    category: 'Road monitoring · System integration',
    summary: 'A React dashboard and Laravel API for reviewing road events and receiving real-time notifications.',
    description: 'A web dashboard and API for reviewing road-monitoring events produced by a camera-based detection pipeline. React, Laravel, and MongoDB support account management, violation records, and real-time notification updates.',
    stack: ['React', 'Laravel', 'MongoDB', 'REST APIs', 'Material UI'],
    repository: 'https://github.com/menxio/RoadSense-system',
    references: [{ label: 'Code: real-time notifications', href: 'https://github.com/menxio/RoadSense-system/commit/1fa7310c581c8902a195cea1c784765e14c563f7' }],
    scope: [
      { title: 'From camera to application', description: 'The repository brings together RTSP input, Python detection scripts, report uploads, API endpoints, and a web interface for reviewing road events.' },
      { title: 'Detection and review', description: 'Python scripts use YOLO, OpenCV, and OCR components for vehicle and plate-related processing. The web application exposes violation records and separate administrator and user views.' },
      { title: 'Working across system boundaries', description: 'MediaMTX, a Node.js upload process, a Laravel API, and MongoDB connect the detection pipeline to the dashboard. This project’s technical scope spans several services rather than a single web application.' },
      { title: 'Prototype scope', description: 'Built for demonstration and testing as part of a client capstone project.' },
    ],
  },
  {
    id: 'wedding', title: 'Online Wedding Invitation',
    context: 'Freelance', art: 'wedding', featured: true,
    contribution: {
      summary: 'Developed the invitation and its RSVP workflow.',
      details: ['Centralized event content and presentation settings in configuration.', 'Implemented the RSVP submission flow with server-side validation and database-backed rate limiting.', 'Built authenticated coordinator tools for reviewing, filtering, and exporting responses.'],
    },
    status: 'Public website',
    image: { src: weddingPreview, alt: 'The public wedding invitation website showing its hero design and navigation.', width: 1905, height: 904 },
    category: 'Invitation & RSVP · Full-stack',
    summary: 'A Next.js invitation with a Supabase-backed RSVP flow and an authenticated coordinator dashboard.',
    description: 'A mobile-first wedding invitation built with Next.js and TypeScript. Configurable presentation sections sit alongside a Supabase-backed RSVP flow and an authenticated coordinator dashboard, bringing a personal visual experience and practical event administration into one application.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Zod'],
    repository: 'https://github.com/menxio/online-wedding-invitation',
    website: { href: 'https://michael-and-marris.vercel.app/', label: 'View invitation' },
    references: [{ label: 'Architecture notes', href: 'https://github.com/menxio/online-wedding-invitation/blob/main/docs/architecture.md' }],
    scope: [
      { title: 'An invitation with a working backend', description: 'The presentation includes a countdown, story, gallery, venue sections, and optional content. Wedding facts, theme tokens, and section order are configuration-driven instead of embedded throughout the visual components.' },
      { title: 'RSVP and coordination', description: 'Guests submit a name and attendance response through a shared RSVP link. Coordinators use an authenticated dashboard to review, filter, and export responses.' },
      { title: 'Validation and access boundaries', description: 'The server route validates bounded input with Zod, verifies Turnstile, and uses database-backed rate limits. Supabase row-level security restricts response access, with privileged database operations kept on the server.' },
      { title: 'A deliberate tradeoff', description: 'The shared RSVP link does not authenticate each guest against an authoritative guest list. Names are not treated as proof of identity, and coordinators reconcile questionable or duplicate responses manually.' },
    ],
  },
  {
    id: 'tap-n-ride', title: 'Tap-N-Ride',
    context: 'College capstone', art: 'transit', featured: false,
    category: 'Connected devices · Full-stack',
    summary: 'Connecting a physical journey to a digital fare system.',
    description: 'A public transportation fare system combining NFC tap-in and tap-out interactions, GPS journey data, and a web application. The project brings embedded hardware and web development together around a familiar everyday problem.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'NFC'],
    repository: 'https://github.com/Clem-Capstone/Tap-N-Ride',
    scope: [
      { title: 'The idea', description: 'Use the start and end of a passenger’s journey to calculate a fare through a tap-based experience.' },
      { title: 'The hardware', description: 'Raspberry Pi, ESP8266, PN532 NFC reader, and NEO6MV2 GPS module connect physical interactions and location data.' },
      { title: 'The application layer', description: 'An Express API and MongoDB models track cards, tap state, routes, balances, and transactions. The tap-out implementation calculates a fare from route distance and updates the passenger’s balance and tap state.' },
    ],
  },
  {
    id: 'appointments', title: 'PAO Online Appointment System',
    context: 'College project', art: 'appointments', featured: false,
    category: 'Appointment system · Full-stack',
    summary: 'An online appointment system for the Public Attorney’s Office.',
    description: 'A college web project for managing legal consultation appointments. React provides the interface, while an Express API and MongoDB handle appointment requests and administrative workflows.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Material UI'],
    repository: 'https://github.com/menxio/PAO-OAS',
    scope: [
      { title: 'The purpose', description: 'Provide a web-based way for clients to book legal consultations with public attorneys.' },
      { title: 'The workflow', description: 'Clients create appointment requests; administrative and employee routes support appointment search, review, rescheduling, and cancellation.' },
      { title: 'The implementation', description: 'The appointment creation handler validates required fields, checks for an existing date conflict, and saves the request with a pending status.' },
    ],
  },
];

export const experience = {
  company: 'Sprobe Inc.', role: 'Software Engineer',
  dates: 'Started June 2025', location: 'Cebu, Philippines',
  summary: 'At Sprobe, I developed business applications, connected third-party systems, and supported releases and production troubleshooting.',
  highlights: [
    { title: 'Full-stack application development', description: 'Developed Laravel and React business features, including memo editing, approval workflows, CSV imports and exports, and responsive interfaces.' },
    { title: 'API and system integrations', description: 'Integrated Microsoft Graph outbound email and migrated an Electron/Vue screen-sharing feature to an updated SkyWay API.' },
    { title: 'Business process automation', description: 'Developed a leave request system with Power Platform and built a separate internal skill-management prototype.' },
    { title: 'Testing and production support', description: 'Added PHPUnit and Playwright tests, supported Docker deployments via SSH, and investigated production database issues.' },
  ],
};

export const engineeringCaseStudies = [
  {
    id: 'graph-email',
    title: 'Microsoft Graph email integration',
    context: 'A Laravel application needed outbound email through Microsoft Graph.',
    approach: 'I integrated Microsoft Graph using OAuth 2.0, handled tokens, and bounded retries so send attempts could finish predictably.',
    result: 'Implemented the outbound email integration and added PHPUnit coverage.',
    stack: ['Laravel', 'Microsoft Graph', 'OAuth 2.0', 'PHPUnit'],
  },
  {
    id: 'leave-automation',
    title: 'Leave request automation',
    context: 'The leave request workflow needed to route submissions through configurable approval stages.',
    approach: 'I developed and enhanced the workflow with role-based access, approval routing, and notifications using Power Apps, Power Automate, and SharePoint.',
    result: 'Completed the leave request system and built a separate internal skill-management prototype.',
    stack: ['Power Apps', 'Power Automate', 'SharePoint'],
  },
  {
    id: 'deployment-operations',
    title: 'Deployment and production troubleshooting',
    context: 'I supported staging and production releases and investigated AWS RDS CPU spikes.',
    approach: 'I compared CloudWatch metrics, EC2 activity, and Linux/Nginx logs. I used SSH and Docker for deployments, then checked application behavior after release.',
    result: 'Performed deployments and investigated the production database issue.',
    stack: ['AWS', 'CloudWatch', 'Linux', 'Nginx', 'Docker', 'SSH'],
  },
];

export const skillGroups = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'Material UI'] },
  { title: 'Backend', skills: ['Laravel', 'PHP', 'Node.js', 'NestJS', 'ASP.NET Core'] },
  { title: 'Data', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'TypeORM', 'Supabase'] },
  { title: 'Delivery & operations', skills: ['AWS', 'Docker', 'Linux', 'Nginx', 'Git', 'SSH'] },
  { title: 'Testing', skills: ['PHPUnit', 'Playwright', 'Jest', 'Vitest'] },
  { title: 'Automation & integrations', skills: ['Power Apps', 'Power Automate', 'SharePoint', 'Microsoft Graph', 'REST APIs', 'OAuth 2.0'] },
];
