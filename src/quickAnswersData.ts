import { engineeringCaseStudies, experience, profile, projects, resumeUrl } from './content';
import { projectHref } from './projectNavigation';
import type { IconName } from './Icons';

export type QuestionId = 'experience' | 'projects' | 'skills' | 'backend' | 'automation' | 'delivery' | 'resume' | 'contact';

export type AnswerLink = {
  label: string;
  href: string;
  icon: IconName;
  external?: boolean;
};

type QuickAnswer = {
  question: string;
  icon: IconName;
  paragraphs: string[];
  links: AnswerLink[];
  followUps: QuestionId[];
};

// Curated facts, not generated replies. Keep these aligned with the résumé and content.ts.
export const quickAnswers: Record<QuestionId, QuickAnswer> = {
  experience: {
    question: 'Tell me about your experience',
    icon: 'code',
    paragraphs: [
      `I previously worked as a ${experience.role} at ${experience.company}`,
      experience.summary,
    ],
    links: [{ label: 'Read my experience', href: '#experience', icon: 'arrow' }],
    followUps: ['skills', 'automation', 'resume'],
  },
  projects: {
    question: 'What have you built?',
    icon: 'layers',
    paragraphs: [
      ...projects.filter(({ featured }) => featured).map(({ title, contribution }) => `${title} — ${contribution?.summary ?? ''}`),
    ],
    links: [
      ...projects.filter(({ featured }) => featured).map(({ id, title }) => ({ label: title, href: projectHref(id), icon: 'arrow' as const })),
      { label: 'Academic projects', href: '#academic', icon: 'arrow' },
    ],
    followUps: ['skills', 'experience', 'contact'],
  },
  skills: {
    question: 'Which technologies have you used?',
    icon: 'terminal',
    paragraphs: [
      'My professional work includes React, Laravel, ASP.NET Core, Vue.js, Microsoft Graph, and Power Platform. I’ve used PHPUnit and Playwright for testing, and Docker, SSH, and AWS tools for delivery and troubleshooting.',
      'My freelance work also includes NestJS, PostgreSQL, TypeORM, Next.js, and Supabase. College projects use Node.js, Express, and MongoDB. You can see the context for each stack in the project notes.',
    ],
    links: [{ label: 'See my toolbox', href: '#skills', icon: 'arrow' }],
    followUps: ['backend', 'delivery', 'automation'],
  },
  backend: {
    question: 'What backend work have you done?',
    icon: 'terminal',
    paragraphs: [
      'My backend work includes NestJS repayment approvals for DCLA and Laravel API changes for RoadSense.',
      engineeringCaseStudies[0].approach,
    ],
    links: [
      { label: 'DCLA case study', href: projectHref('dcla'), icon: 'arrow' },
      { label: 'Microsoft Graph integration', href: '#graph-email', icon: 'arrow' },
    ],
    followUps: ['projects', 'delivery', 'skills'],
  },
  automation: {
    question: 'What about automation and AI?',
    icon: 'workflow',
    paragraphs: [engineeringCaseStudies[1].approach, profile.learning],
    links: [{ label: 'Leave request automation', href: '#leave-automation', icon: 'arrow' }],
    followUps: ['experience', 'projects', 'contact'],
  },
  delivery: {
    question: 'What have you tested and deployed?',
    icon: 'terminal',
    paragraphs: [experience.highlights[3].description, engineeringCaseStudies[2].approach],
    links: [{ label: 'Deployment and troubleshooting', href: '#deployment-operations', icon: 'arrow' }],
    followUps: ['experience', 'backend', 'projects'],
  },
  resume: {
    question: 'Can I see your résumé?',
    icon: 'file',
    paragraphs: [
      profile.resumeNote,
    ],
    links: [{ label: 'Open résumé · PDF', href: resumeUrl, icon: 'file', external: true }],
    followUps: ['experience', 'projects', 'contact'],
  },
  contact: {
    question: 'Let’s discuss an opportunity',
    icon: 'mail',
    paragraphs: [
      'I’m open to software engineering, full-stack and backend development, integration, and automation work.',
      `You can email me at ${profile.email}. I’d be happy to hear about the role or project you have in mind.`,
    ],
    links: [
      { label: 'Send an email', href: `mailto:${profile.email}`, icon: 'mail' },
      { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin', external: true },
    ],
    followUps: ['resume', 'projects', 'skills'],
  },
};

export const initialQuestions: QuestionId[] = ['experience', 'projects', 'skills', 'resume', 'contact'];
