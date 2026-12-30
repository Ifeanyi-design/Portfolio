import type { SiteConfig } from '../types';

/**
 * Single source of truth for personal positioning and contact details.
 * Positioned for UK, European, and global B2B freelance & contract engineering.
 */
export const site: SiteConfig = {
  name: 'Ifeanyi Agada',
  role: 'Full-Stack & AI Engineer',
  shortRole: 'Full-Stack & AI Engineer',
  availability: 'Available for UK & EU Contracts · UTC+1',
  availabilityShort: 'Available for UK & EU Contracts',
  intro: 'TypeScript / Next.js · Python / FastAPI · AI Agents, RAG & MCP Servers',
  valueProp:
    'I design and ship production web applications and practical AI systems — multi-stage agents, pgvector RAG, MCP integrations, and full-stack SaaS products — for startups and digital agencies across the UK, Europe, and remote teams worldwide.',
  about: [
    'I am an independent full-stack and AI engineer working across TypeScript/Next.js and Python/FastAPI. My focus is shipping systems that survive real users — clean PostgreSQL data models, hardened authentication, automated tests, and AI layers engineered for reliability rather than demos.',
    'Recent builds span approval-first AI agent platforms with pgvector memory and Remote MCP servers (Pulse Desk), zero-server-cost browser AI tools powered by Whisper and WebCodecs (CapLocal), AI voice-dispatch and Stripe escrow backends (ServiceSync), and high-throughput Next.js platforms (Touchline).',
    'Operating on UTC+1 gives me full working-day overlap with teams in London (GMT/BST) and across Europe (CET/CEST). I work on straightforward B2B independent-contractor terms with GBP, EUR, or USD invoicing, written IP assignment, and GDPR-safe development practices.',
  ],
  interests: [
    'AI Agents & Orchestration',
    'MCP Servers',
    'RAG & pgvector',
    'Next.js & TypeScript',
    'FastAPI & Python',
    'SaaS Architecture',
    'Browser AI & WebCodecs',
    'B2B Product Engineering',
  ],
  email: 'ifeanyiagada123@gmail.com',
  // Paste your free Cal.com booking URL here (e.g. 'https://cal.com/ifeanyi-agada/15min')
  // to automatically enable the "Book a 15-min Call" button in the Hero & Contact sections.
  calUrl: 'https://cal.com/ifeanyi-agada-rl07dm/15min',
  location: 'Remote · UK & EU Hours (UTC+1)',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Ifeanyi-design' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ifeanyi-agada-763215368/' },
  ],
};
