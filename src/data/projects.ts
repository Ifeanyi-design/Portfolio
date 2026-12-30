import type { Project } from '../types';

/**
 * Six flagship shipped projects verified directly from production deployments
 * and active repositories — structured as commercial Problem → Solution case studies.
 */
export const projects: readonly Project[] = [
  {
    id: 'pulse-desk',
    outcomeTitle: 'Approval-first AI social operations OS with Remote MCP Server',
    tags: ['AI Engineering', 'MCP Server', 'Full-Stack SaaS'],
    role: 'Lead Engineer',
    category: 'ai',
    problem:
      'Agencies and lean product teams want AI to draft, format, and schedule multi-channel content, but generic wrappers either publish low-quality copy unchecked or lock teams into a single model vendor.',
    solution:
      'An approval-first AI operating system built with Next.js, Prisma, and PostgreSQL/pgvector — combining a 3-stage Planner → Writer → Critic quality gate, encrypted BYOK model routing, and a Remote MCP Server.',
    features: [
      '3-stage Planner → Platform-Native Writer → Critic AI pipeline grounded in semantic pgvector brand memory',
      'Remote MCP Server with one-time pair keys so Claude, ChatGPT, and Cursor can draft and schedule safely',
      'AES-256-GCM BYOK key encryption, no-login client magic-link approvals, and browser-side media prep',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'pgvector', 'MCP', 'Cloudflare R2', 'Zod'],
    image: {
      desktop: '/screenshots/pulsedesk-home.png',
      mobile: null,
      alt: 'Pulse Desk approval-first AI social operations platform interface',
    },
    links: {
      demo: '#',
      github: 'https://github.com/Ifeanyi-design/pulse-desk',
    },
    isConcept: false,
    statusLabel: 'Open Source AI',
  },
  {
    id: 'caplocal',
    outcomeTitle: '100% browser-local AI auto-caption & video studio PWA',
    tags: ['Browser AI', 'WebCodecs', 'TypeScript PWA'],
    role: 'Solo Engineer',
    category: 'ai',
    problem:
      'Creator and marketing teams pay recurring cloud GPU fees and wait on slow uploads just to generate animated captions, compress footage, or reframe clips for 9:16 social formats.',
    solution:
      'A zero-signup Progressive Web App running Whisper transcription (Transformers.js WebGPU/WASM) and H.264 MP4 rendering (Mediabunny + WebCodecs) completely on the user’s device — zero uploads and zero server GPU cost.',
    features: [
      'On-device Whisper AI speech transcription via WebGPU/WASM with cached model weights and complete privacy',
      'Hardware-accelerated H.264 MP4 rendering via WebCodecs with 10 animated caption styles and zero watermarks',
      'Full browser media toolkit: video compressor, 9:16 resizer, MP3/WAV audio extractor, and platform safe zones',
    ],
    stack: ['Next.js', 'TypeScript', 'Transformers.js', 'Whisper', 'WebCodecs', 'WASM', 'PWA'],
    image: {
      desktop: '/screenshots/caplocal-hero.png',
      mobile: null,
      alt: 'CapLocal 100% browser-local AI auto-caption and creator tools studio',
    },
    links: {
      demo: 'https://caplocal.vercel.app',
      github: '#',
    },
    isConcept: false,
  },
  {
    id: 'servicesync',
    outcomeTitle: 'AI triage, automated voice dispatch & Stripe escrow platform',
    tags: ['AI Agents', 'Voice Dispatch', 'FastAPI'],
    role: 'Solo Engineer',
    category: 'ai',
    problem:
      'Home and commercial service businesses lose high-intent leads to slow phone tag and manual quoting, while customers deal with opaque pricing and zero upfront payment protection.',
    solution:
      'A FastAPI operating layer and marketplace pairing conversational AI triage with an automated CALL-E voice dispatcher, provider-agnostic LLM routing, and upfront Stripe escrow payouts.',
    features: [
      'Provider-agnostic LLM intake (Gemini / Groq / Ollama) diagnosing jobs and auto-matching verified pros',
      'CALL-E AI voice dispatcher that phones matched contractors and captures structured price, ETA, and availability',
      'Upfront Stripe escrow infrastructure, Alembic migrations, and a 28-test offline pytest suite',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLModel', 'Gemini / Groq / Ollama', 'Stripe', 'Alembic', 'pytest'],
    image: {
      desktop: '/screenshots/servicesync-landing.png',
      mobile: null,
      alt: 'ServiceSync AI triage and automated contractor dispatch interface',
    },
    links: {
      demo: 'https://servicesync-2lct.onrender.com/',
      github: 'https://github.com/Ifeanyi-design/ServiceSync',
    },
    isConcept: false,
  },
  {
    id: 'atlas',
    outcomeTitle: 'Project-scoped MCP engineering memory for AI coding agents',
    tags: ['MCP Server', 'RAG / pgvector', 'Developer Tools'],
    role: 'Solo Engineer',
    category: 'ai',
    problem:
      'AI coding agents start every new session blind to prior engineering intent — repeatedly debating settled trade-offs or silently reversing database, auth, and architectural decisions.',
    solution:
      'Built for OpenAI Build Week, ATLAS is a dedicated MCP server that persists structured architectural decisions with their rationale and warns agents before a conflicting change becomes code.',
    features: [
      'MCP tool suite (get_context, log_decision, search, override_conflict) blocking silent architecture drift',
      'Dual storage backend: lightweight SQLite locally or shared PostgreSQL + pgvector for engineering teams',
      'Searchable audit dashboard tracking decision timelines, conflict overrides, and estimated tokens avoided',
    ],
    stack: ['Python', 'FastAPI', 'MCP', 'PostgreSQL', 'pgvector', 'SQLite', 'Docker'],
    image: {
      desktop: '/screenshots/atlas-dashboard.png',
      mobile: null,
      alt: 'ATLAS engineering context dashboard displaying decision memory and token metrics',
    },
    links: {
      demo: '#',
      github: 'https://github.com/Ifeanyi-design/ATLAS',
    },
    isConcept: false,
    statusLabel: 'Open Source MCP',
  },
  {
    id: 'touchline',
    outcomeTitle: 'Live football match centre, multi-view hub & staff admin console',
    tags: ['Full-Stack Next.js', 'Hardened Auth', 'Real-Time Data'],
    role: 'Solo Engineer',
    category: 'web',
    problem:
      'High-traffic sports platforms struggle to deliver live scores, multi-game viewing, and persistent chat without blowing upstream API quotas or shipping weak session security.',
    solution:
      'A full-stack Next.js and PostgreSQL/Drizzle match centre featuring live score tickers, 2/4-game Multiview, budgeted sync pipelines with advisory locks, and defense-in-depth authentication.',
    features: [
      'Live score ticker, tactical XI match centre, spoiler-free catch-up rail, 4-game Multiview, and Match Chat',
      'Hardened security: scrypt password hashing, HMAC-signed Postgres sessions, rate limiting, and CSP/HSTS headers',
      'Budgeted upstream sync jobs with PostgreSQL advisory locks plus a full staff moderation and rights console',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Neon', 'Docker', 'REST APIs'],
    image: {
      desktop: '/screenshots/touchline-home.png',
      mobile: null,
      alt: 'Touchline live football match centre showing real-time scores and upcoming fixtures',
    },
    links: {
      demo: 'https://touchline-football-blush.vercel.app',
      github: 'https://github.com/Ifeanyi-design/touchline-football',
    },
    isConcept: false,
  },
  {
    id: 'manga-forge',
    outcomeTitle: 'Browser-based interactive canvas & multi-page storyboarding studio',
    tags: ['React Canvas', 'Offline-First', 'Product UI'],
    role: 'Solo Engineer',
    category: 'web',
    problem:
      'Visual creators rely on heavy desktop suites just to lay out multi-panel grids, manage speech bubbles, organize chapters, and export clean storyboards.',
    solution:
      'An offline-first browser studio built with React, TypeScript, Konva, and IndexedDB — delivering responsive canvas manipulation, multi-chapter persistence, and print-ready exports.',
    features: [
      'Interactive Konva canvas for customizable panel layouts, speech bubbles, SFX, and layer controls',
      'Offline-first multi-chapter project persistence engineered with Zustand and browser IndexedDB',
      'Clean high-resolution export pipeline designed for fast editing directly in the browser',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'react-konva', 'Zustand', 'IndexedDB'],
    image: {
      desktop: '/screenshots/manga-studio-desktop.png',
      mobile: null,
      alt: 'PageForge Manga Studio interactive browser canvas with layer and panel controls',
    },
    links: {
      demo: 'https://mangastudio-4rc6.onrender.com',
      github: 'https://github.com/Ifeanyi-design/mangaStudio',
    },
    isConcept: false,
  },
];
