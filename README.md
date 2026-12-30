# NOVA AI AGENT STUDIO V2.0

A multi-agent AI workspace built with Next.js, TypeScript, Tailwind CSS, Gemini, OpenAI, Claude, and Supabase.

## Features
- Multi-provider agent orchestration (Gemini, OpenAI, Anthropic)
- Dashboard and agent run interface
- Optional Supabase persistence and vector retrieval (RAG)
- Human approval queue foundation
- Server-only provider credentials

## Requirements
- Node.js 20.9+
- npm
- API keys for the providers you want to use
- Supabase project (optional for local AI runs; required for persistent memory)

## Setup
1. Copy `.env.example` to `.env.local`.
2. Add your provider keys and Supabase values. Never commit `.env.local`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Supabase
Run `supabase/schema.sql` in the Supabase SQL Editor. The schema enables pgvector and creates a private memory table plus a similarity-search function.

## Security
- Keep all API keys on the server.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` through a `NEXT_PUBLIC_` variable.
- Configure Supabase Row Level Security and authentication before using this with real users.
- Human approval is a UI/API foundation, not a complete authorization system.

## Scripts
- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run typecheck` — TypeScript check
