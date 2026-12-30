import type { SkillGroup } from '../types';

/**
 * Grouped technical stack reflecting real shipped repositories.
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering & Agents',
    level: 'Core',
    note: 'Production LLM pipelines, semantic retrieval, tool-calling agents, and Remote MCP servers.',
    skills: [
      'AI Agents', 'MCP Servers', 'RAG', 'pgvector',
      'Tool Calling', 'OpenAI / Claude / Gemini', 'Whisper / Transformers.js', 'LangGraph',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API Architecture',
    level: 'Core',
    note: 'Typed APIs, relational data modelling, hardened auth, escrow payments, and background workers.',
    skills: [
      'Python', 'FastAPI', 'Flask', 'NestJS', 'PostgreSQL',
      'SQLModel / Prisma / Drizzle', 'REST APIs', 'Redis / BullMQ', 'Stripe', 'pytest',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Interactive UI',
    level: 'Core',
    note: 'Fast Next.js apps, browser-local WebCodecs/WASM tools, canvas editors, and mobile clients.',
    skills: [
      'TypeScript', 'Next.js', 'React', 'Tailwind CSS',
      'Vite', 'Zustand', 'WebCodecs / FFmpeg.wasm', 'React Native / Expo',
    ],
  },
  {
    id: 'infrastructure',
    title: 'Cloud, Data & Delivery',
    level: 'Applied',
    note: 'Containerized deployments, object storage, security headers, and automated CI workflows.',
    skills: [
      'Docker', 'Neon / Supabase', 'Cloudflare R2', 'Vercel',
      'Render', 'Alembic', 'GitHub Actions', 'Linux',
    ],
  },
  {
    id: 'computer-vision',
    title: 'Applied ML & Computer Vision',
    level: 'Applied',
    note: 'Award-winning computer vision builds and real-time inference pipelines.',
    skills: [
      'PyTorch', 'OpenCV', 'YOLO', 'scikit-learn',
      'NumPy', 'Pandas', 'WebGPU / WASM Inference',
    ],
  },
  {
    id: 'delivery',
    title: 'B2B Contract & Security Habits',
    level: 'Core',
    note: 'Built for UK and European clients who need clean handovers and zero surprises.',
    skills: [
      'Written IP Assignment', 'GDPR-Safe Test Data', 'Rate Limiting & CSP',
      'AES-256-GCM Encryption', 'Weekly Staging Demos', 'Technical Docs',
    ],
  },
];
