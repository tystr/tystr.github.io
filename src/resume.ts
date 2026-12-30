// Everything on the site comes from this file: the page, the search-engine
// data (JSON-LD), /llms.txt and the PDF. Edit it, then commit and push to publish.

export interface Role {
  title: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, leave out for a current role
  summary?: string;
  points: string[];
  tech?: string[]; // most relevant first: the page and PDF show the first six
}

export interface Job {
  company: string;
  confidential?: boolean; // keeps a placeholder name out of the search-engine data
  url?: string;
  location?: string;
  about?: string;
  roles: Role[]; // newest first
}

export const updated = '2026-12-30'; // change whenever you edit the content

export const person = {
  name: 'Tyler Stroud',
  headline: 'VP / Head of Engineering',
  // Shown in search results. Keep it under about 160 characters.
  description:
    'Tyler Stroud is a VP-level engineering leader in Columbus, Ohio, with 15+ years in software, ad tech, and cloud modernization.',
  intro:
    'I lead engineering teams that build ad tech at scale. I’ve been VP of Engineering at three companies, led a 30-person department, and designed an email platform that drove over $3M a year.',
  city: 'Columbus',
  region: 'OH',
  email: 'tyler@tylerstroud.com',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tylerstroud' },
    { label: 'GitHub', url: 'https://github.com/tystr' },
  ],
};

export const about = 'Away from work, I spend time with my family, tinker with side projects, and play guitar and piano.';

// The next three lists are the at-a-glance panel at the top of the page.
export const strengths = [
  { title: 'Building and leading teams', proof: 'Led 30 people across four teams at What If Media Group, managed 15 engineers at Zeeto, and hired a team of six at Tibrio' },
  { title: 'Building ad tech at scale', proof: 'Real-time bidding, lead generation and routing, and email at 2 billion sends a year' },
  { title: 'Modernizing platforms', proof: 'Split a legacy monolith into services that teams own end to end, and turned batch jobs into a real-time event stream' },
  { title: 'Improving how teams deliver', proof: 'Introduced agile planning, code review, and CI/CD pipelines across three companies' },
  { title: 'AI-enabled engineering', proof: 'Building agentic workflows that improve how software is planned, developed, tested, and delivered' },
];

export const results = [
  { figure: '112%', text: 'revenue growth in nine months, helped by automated bidding', where: 'OTTO Quotes AI' },
  { figure: '52%', text: 'lower infrastructure spend', where: 'Tibrio' },
  { figure: '$3M+', text: 'annual revenue from an in-house email platform', where: 'Tibrio' },
];

export const stack = [
  { group: 'Cloud', items: ['AWS', 'Docker', 'Kubernetes'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Kafka', 'Redis', 'Snowflake'] },
  { group: 'Languages', items: ['Java', 'Python', 'PHP', 'Go', 'TypeScript', 'Node.js', 'React'] },
];

export const jobs: Job[] = [
  {
    company: 'Confidential Company',
    confidential: true,
    location: 'Remote',
    about: 'User acquisition and lead generation.',
    roles: [
      {
        title: 'Independent Contractor',
        start: '2026-11',
        points: [
          'Optimized the speed and reliability of a production monetization widget, cutting failed views by 25% and 95th-percentile load time by 28%.',
          'Built a multi-agent workflow that manages A/B tests from hypothesis to recorded outcome, optimizing for conversion, with a human-in-the-loop check before launch.',
          'Built multi-agent AI workflows for software development, testing, and code review.',
        ],
        tech: ['AWS', 'Supabase', 'PostgreSQL', 'Python', 'TypeScript', 'React', 'Docker', 'MySQL', 'PHP', 'TanStack'],
      },
    ],
  },
  {
    company: 'OTTO Quotes AI',
    url: 'https://ottoquotes.ai',
    location: 'Miami, FL (Remote)',
    about: 'Digital broker for auto, home, and pet insurance.',
    roles: [
      {
        title: 'VP of Engineering',
        start: '2023-09',
        end: '2025-05',
        summary:
          'Led product and development of the proprietary lead generation platform, owning the roadmap for automated media buying, real-time bidding, and real-time funnel testing.',
        points: [
          'Led development of automated bidding in about three months, enabling media buyers to scale campaigns and helping grow revenue 112% in nine months.',
          'Cut infrastructure costs by 30% through right-sizing and strategic vendor relationships.',
          'Led the entire engineering organization across frontend, backend, and QA, growing it from 12 to 14 with the hire of a frontend engineer and a tech support specialist.',
          'Led the technical implementation of an email and SMS remarketing program that drove millions of users back through compliant messaging.',
          'Launched a new outbound call and warm transfer product.',
        ],
        tech: ['AWS', 'PHP', 'Python', 'Node.js', 'TypeScript', 'React', 'Vercel', 'Next.js', 'MySQL', 'Redis'],
      },
    ],
  },
  {
    company: 'What If Media Group',
    url: 'https://www.whatifmediagroup.com',
    location: 'Fort Lee, NJ',
    about: 'Advertising technology company focused on consumer acquisition.',
    roles: [
      {
        title: 'VP of Engineering',
        start: '2022-02',
        end: '2023-03',
        summary:
          'Led a 30-person department of four teams, three through their managers and one directly. Planned and delivered the roadmap for first-party sites, list management, and email, SMS, and push messaging.',
        points: [
          'Mentored a senior engineer and promoted them to engineering manager.',
          'Rolled out agile practices across the department, bringing consistency to how teams planned and delivered their roadmaps.',
          'Broke up a legacy monolith into services, rebuilding slow areas for performance and giving teams their own vertical slices to develop and release independently.',
          'Built a real-time event stream connecting disparate systems, replacing periodic batch jobs.',
        ],
        tech: ['AWS', 'Java', 'Python', 'Kafka', 'Snowflake', 'Kubernetes', 'Ruby', 'PHP', 'Node.js', 'React', 'PostgreSQL', 'DynamoDB', 'Redis', 'Docker'],
      },
      {
        title: 'Director of Engineering',
        start: '2021-04',
        end: '2022-02',
        points: [
          'Restructured engineering to create a dedicated team for cross-department data engineering, and led it directly.',
          'Built an identity service to unify user data fragmented across separate systems, creating a single source of truth for tens of millions of users and processing millions of events daily.',
          'Maintained a high standard of code quality by tracking quality metrics and testing.',
        ],
        tech: ['AWS', 'Java', 'Python', 'Kafka', 'DynamoDB', 'Snowflake', 'Go', 'React', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes'],
      },
      {
        title: 'Senior Engineering Manager',
        start: '2020-06',
        end: '2021-04',
        summary: 'Led the team behind the technology that acquired hundreds of thousands of users daily.',
        points: [
          'Introduced agile development to the organization, improving the team’s ability to plan sprints and deliver milestones on time.',
          'Established monitoring and alerting around baseline performance, cutting response time to production issues and catching regressions in new releases.',
        ],
        tech: ['AWS', 'Java', 'Python', 'React', 'PostgreSQL', 'Kubernetes', 'Go', 'Snowflake', 'Redis', 'Docker', 'Jenkins'],
      },
    ],
  },
  {
    company: 'Conductor',
    url: 'https://www.conductor.com',
    location: 'New York, NY',
    roles: [
      {
        title: 'Engineering Manager',
        start: '2019-04',
        end: '2020-06',
        summary: 'Led a distributed team of 4 responsible for test infrastructure and product delivery for over a dozen feature teams.',
        points: [
          'Added code analysis to the CI/CD pipeline for the entire engineering organization: 12+ feature teams and hundreds of microservices.',
          'Introduced on-demand environments to support product acceptance testing and reduce time to production.',
          'Supported the adoption of ISO 27001.',
        ],
        tech: ['AWS', 'Java', 'Docker', 'Kubernetes', 'Jenkins', 'Selenium', 'Scala', 'Python', 'Go', 'TypeScript', 'React', 'MySQL'],
      },
    ],
  },
  {
    company: 'Tibrio',
    location: 'New York, NY',
    about: 'Spun out of Zeeto to connect advertisers with targeted, first-party audiences.',
    roles: [
      {
        title: 'VP of Engineering',
        start: '2016-10',
        end: '2019-02',
        summary:
          'Recruited to build and grow engineering and technology operations. Hired a lean team of six and set the product and technology roadmap with the CPO.',
        points: [
          'Established a culture of product-focused engineering, with code review, QA processes, and a CI/CD pipeline.',
          'Reduced infrastructure spend by 52% through capacity planning, right-sizing, and autoscaling.',
          'Launched a reimagined concept for one of the company’s sites, adding $50k in monthly revenue.',
          'Served as chief architect of an internal email marketing platform that sent 2 billion emails a year and drove over $3M in annual revenue.',
        ],
        tech: ['AWS', 'PHP', 'Python', 'Docker', 'RabbitMQ', 'Elasticsearch', 'Node.js', 'MySQL', 'Redis', 'Selenium'],
      },
    ],
  },
  {
    company: 'Zeeto',
    url: 'https://www.zeeto.io',
    location: 'San Diego, CA',
    about: 'Ad network that uses questions to target ads.',
    roles: [
      {
        title: 'Director of Engineering',
        start: '2015-07',
        end: '2016-10',
        summary:
          'Managed 15 engineers across multiple teams, reporting to the CTO, and owned the registration marketing SaaS platform from architecture to release.',
        points: [
          'Led development and release of a proprietary lead routing platform, lowering costs by over $60k.',
          'Established code review processes that reduced the number of defects reaching production.',
        ],
        tech: ['AWS', 'PHP', 'Java', 'MongoDB', 'Docker', 'RabbitMQ', 'MySQL', 'Mesosphere DC/OS', 'Redis', 'Jenkins'],
      },
      {
        title: 'Senior Software Engineer',
        start: '2011-10',
        end: '2015-07',
        summary: 'Joined as the second technical hire to redevelop the core data monetization platform.',
        points: [
          'Introduced unit testing, functional testing, and TDD, resulting in fewer bugs in production.',
          'Built CI/CD pipelines and automated deployments, reducing the time and effort to release.',
          'Took over provisioning and management of the AWS infrastructure.',
        ],
        tech: ['AWS', 'PHP', 'Symfony', 'MongoDB', 'RabbitMQ', 'Jenkins', 'MySQL', 'Behat', 'Selenium', 'Redis'],
      },
    ],
  },
  {
    company: 'Applus+ RTD',
    url: 'https://www.applus.com',
    location: 'Bakersfield, CA',
    about: 'International non-destructive testing and inspection company.',
    roles: [
      {
        title: 'Software Developer',
        start: '2010-05',
        end: '2011-10',
        points: [
          'Combined large amounts of geospatial data into reports tracking oilfield pipeline inspections.',
          'Administered the Windows and Linux servers behind more than a dozen client-facing websites.',
          'Gathered requirements and planned software projects tailored to each client.',
        ],
        tech: ['PHP', 'MySQL', 'MSSQL', 'Linux', 'Apache', 'IIS', 'VMware ESXi'],
      },
    ],
  },
];

export const skills = [
  {
    group: 'Leadership',
    items: ['Team leadership and performance management', 'strategic product development', 'technology strategy and roadmap', 'process and productivity improvement', 'project management'],
  },
  {
    group: 'Engineering',
    items: ['Software architecture', 'distributed systems', 'service-oriented architecture and microservices', 'CI/CD pipelines', 'object-oriented programming'],
  },
  {
    group: 'AI',
    items: ['Claude', 'Codex', 'agent orchestration', 'Model Context Protocol (MCP)', 'context engineering', 'AI-assisted SDLC'],
  },
  {
    group: 'Ad tech',
    items: ['Real-time bidding', 'A/B and multivariate testing', 'lead generation and routing', 'email and SMS marketing', 'ad inventory management'],
  },
];

export const education = {
  degree: 'B.A. Mass Communication',
  school: 'North Greenville University',
  location: 'Tigerville, SC',
  year: '2007',
};

export function formatMonth(value?: string): string {
  if (value === undefined) return 'Present';
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) throw new Error(`"${value}" in src/resume.ts is not a date in the form YYYY-MM.`);
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
