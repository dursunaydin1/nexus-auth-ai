# Next.js Supabase & OpenAI Auth Starter

A premium authentication boilerplate featuring **AI-enhanced user experience**. Built with Next.js 15, Supabase SSR, and the Vercel AI SDK.

## Showcase

<div align="center">
  <img src="public/login.png" width="800" alt="Login Page" />
  <br />
  <img src="public/signup.png" width="800" alt="Signup Page" />
  <br />
  <img src="public/dashboard.png" width="800" alt="Dashboard Page" />
</div>

## Features

- **🚀 Next.js 15 (App Router)**: High-performance routing and rendering.
- **🛡️ Supabase Auth**: Secure authentication flow with `@supabase/ssr`.
- **🤖 AI Form Sidekick**: Interactive assistant providing real-time guidance during Signup and Login (OpenAI GPT-4o-mini).
- **💎 Premium UI**: Modern dark aesthetic using Tailwind CSS & Shadcn/UI.
- **⚡ Server Actions**: Clean, secure, and purely server-side auth logic.

## Getting Started

1. **Environment Variables**:
   Create a `.env.local` file with the following keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   OPENAI_API_KEY=your_openai_api_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Auth**: [Supabase](https://supabase.com/)
- **AI**: [OpenAI](https://openai.com/) via [Vercel AI SDK](https://sdk.vercel.ai/)
- **UI Components**: [Shadcn/UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
