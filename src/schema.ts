// Structured data that tells search and answer engines who this page is about.
import { education, jobs, person, skills, stack, updated } from './resume';

export function buildSchema(site: string) {
  const roles = jobs.filter((job) => !job.confidential).flatMap((job) => job.roles.map((role) => ({ job, role })));
  const organization = (job: (typeof jobs)[number]) => ({ '@type': 'Organization', name: job.company, url: job.url });
  const tech = jobs.flatMap((job) => job.roles.flatMap((role) => role.tech ?? []));
  const current = roles.filter(({ role }) => !role.end);

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': site,
    url: site,
    name: `${person.name}, ${person.headline}`,
    inLanguage: 'en-US',
    // Google requires a time and timezone here, not just a date.
    dateModified: `${updated}T00:00:00-05:00`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${site}#person`,
      name: person.name,
      url: site,
      description: person.description,
      jobTitle: person.headline,
      email: `mailto:${person.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: person.city,
        addressRegion: person.region,
        addressCountry: 'US',
      },
      sameAs: person.links.map((link) => link.url),
      knowsAbout: [...new Set([...[...skills, ...stack].flatMap((group) => group.items), ...tech])],
      worksFor: current.length ? current.map(({ job }) => organization(job)) : undefined,
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: education.school },
        ...roles
          .filter(({ role }) => role.end)
          .map(({ job, role }) => ({
            '@type': 'OrganizationRole',
            roleName: role.title,
            startDate: role.start,
            endDate: role.end,
            alumniOf: organization(job),
          })),
      ],
    },
  };
}
