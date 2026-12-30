import type { ServicePackage } from '../types';

/**
 * Three productized engineering packages tailored for UK, European, and remote
 * startups and digital agencies — fixed scope, zero ambiguity.
 */
export const services: readonly ServicePackage[] = [
  {
    id: 'ai-mvp-sprint',
    title: 'AI Feature & Agent MVP Sprint',
    audience: 'For startups & SMEs adding real AI capabilities to their product',
    timeline: '1–2 weeks',
    pricing: 'From £800 / €950',
    pitch:
      'Move past fragile no-code zaps. I architect and ship production AI features — RAG over private docs, multi-stage agents, voice/enquiry triage, or custom MCP servers — wired directly into your backend.',
    deliverables: [
      'Provider-agnostic LLM & RAG architecture (OpenAI, Claude, Gemini, or local)',
      'PostgreSQL + pgvector retrieval, tool-calling, or Remote MCP server endpoints',
      'Clean web UI or REST API integration with automated tests and fallback handling',
      'Full source code ownership, environment docs, and live deployment',
    ],
    tech: ['Python', 'FastAPI', 'TypeScript', 'pgvector', 'MCP', 'AI Agents', 'RAG'],
    featured: true,
  },
  {
    id: 'fullstack-mvp',
    title: 'Full-Stack SaaS & Web App Build',
    audience: 'For founders & teams shipping a new web product or internal tool',
    timeline: '2–4 weeks',
    pricing: 'From £1,500 / €1,800',
    pitch:
      'End-to-end engineering from schema design to live launch — fast Next.js/TypeScript frontends backed by reliable PostgreSQL databases, hardened authentication, Stripe billing, and admin consoles.',
    deliverables: [
      'Responsive Next.js / React + TypeScript application tailored to your workflows',
      'PostgreSQL schema (Drizzle / Prisma / SQLModel), auth, and role-based access',
      'Stripe payments/escrow, webhooks, rate limiting, and security headers',
      'Production deployment on Vercel, Render, or Docker with handover documentation',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Drizzle / Prisma', 'Stripe'],
  },
  {
    id: 'agency-overflow',
    title: 'Agency Overflow & B2B Contract Dev',
    audience: 'For UK & EU digital studios and product teams needing extra velocity',
    timeline: 'Weekly / Monthly',
    pricing: '£20–£35/hr · £500+/wk',
    pitch:
      'Plug-and-play senior-habit engineering capacity without full-time hiring overhead. I ship clean pull requests straight into your repositories during UK/EU working hours (UTC+1).',
    deliverables: [
      'Full working-day overlap with London (GMT/BST) and Central Europe (CET/CEST)',
      'Feature delivery across Next.js, TypeScript, Python/FastAPI, and AI integrations',
      'Optional paid 3–5 day scoped trial sprint before committing to ongoing hours',
      'Simple B2B invoicing (GBP / EUR / USD), written IP transfer, and GDPR-safe workflows',
    ],
    tech: ['TypeScript', 'Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Git / PR Reviews'],
  },
];
