# Next.js Supabase & OpenAI Auth Starter - PRD

## Purpose
Create a modern, AI-powered authentication system using Next.js, Supabase, and OpenAI to learn full-stack development with a premium user experience.

## Target User
Developers learning Next.js, Supabase, and AI integration (OpenAI API).

## Core Features
### 1. Authentication (Supabase)
- Email & Password Sign Up (via Server Actions)
- Email verification (with dedicated callback route)
- Login (via Server Actions)
- Logout & Session management (@supabase/ssr)
- Protected route middleware

### 2. AI Assistant (OpenAI)
- **AI Form sidekick**: Live guidance during signup/login using OpenAI.
- Context-aware feedback on password strength and security.
- Interactive welcome messages based on session state.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Auth/Backend**: Supabase
- **AI**: OpenAI API (Vercel AI SDK)
- **Language**: TypeScript
- **UI**: Tailwind CSS + Shadcn/UI

## Learning Focus
- Modern Auth flow in Next.js App Router
- Integrating AI (OpenAI) into UI/UX
- Securely handling API keys (.env.local)
- Professional project folder structure (`src/`, `utils/`, `lib/`)

## Deliverables
- Fully working Next.js + Supabase + OpenAI project
- Interactive AI-powered Auth components
- Comprehensive README with setup instructions
- Inline comments explaining complex logic

## Notes
- AI integration should be step-by-step (Phase 2 after core Auth setup).
- Use OpenAI for intelligent feedback, not just static messages.
