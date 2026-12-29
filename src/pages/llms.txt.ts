// Plain-Markdown version of the resume for AI assistants.
import type { APIRoute } from 'astro';
import { about, education, formatMonth, jobs, person, results, skills, stack, strengths } from '../resume';

export const GET: APIRoute = () => {
  const lines = [
    `# ${person.name}`,
    '',
    `> ${person.description}`,
    '',
    person.intro,
    '',
    '## Strengths',
    '',
    ...strengths.map((item) => `- ${item.title}: ${item.proof}`),
    '',
    '## Selected results',
    '',
    ...results.map((item) => `- ${item.figure} ${item.text} (${item.where})`),
    '',
    '## Contact',
    '',
    `- Email: ${person.email}`,
    ...person.links.map((link) => `- [${link.label}](${link.url})`),
    '',
    '## Experience',
    '',
    ...jobs.flatMap((job) =>
      job.roles.flatMap((role) => [
        `### ${role.title}, ${job.company} (${formatMonth(role.start)} to ${formatMonth(role.end)})`,
        '',
        ...(job.location || job.about ? [[job.location, job.about].filter(Boolean).join('. '), ''] : []),
        ...(role.summary ? [role.summary, ''] : []),
        ...role.points.map((point) => `- ${point}`),
        ...(role.tech ? [`- Technologies: ${role.tech.join(', ')}`] : []),
        '',
      ]),
    ),
    '## Skills',
    '',
    ...[...skills, ...stack].map((skill) => `- ${skill.group}: ${skill.items.join(', ')}`),
    '',
    '## Education',
    '',
    `${education.degree}, ${education.school}, ${education.year}`,
    '',
    '## About',
    '',
    about,
    '',
  ];
  return new Response(lines.join('\n'));
};
