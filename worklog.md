---
Task ID: 1
Agent: Main Agent
Task: Build PromptForge - AI System Prompt Generator Web App

Work Log:
- Initialized Next.js 16 project with fullstack-dev skill
- Designed and built complete PromptForge web application
- Updated Prisma schema with Prompt model (20+ fields)
- Created 3 API routes: /api/generate (AI), /api/prompts (CRUD), /api/prompts/[id] (DELETE/PATCH)
- Built Zustand store for wizard state management
- Built complete single-page UI with Hero, Features, Builder, History, Footer
- Implemented 6-step wizard: Business Context, AI Role, Personality, Knowledge, Output, Generate
- Added AI-powered prompt generation via z-ai-web-dev-sdk
- Added live preview, copy, save, download, regenerate features
- Added history section with save/load/delete/favorite functionality
- Added dark mode, animations, glassmorphism, responsive design
- All lint checks pass, dev server running, API endpoints verified

Stage Summary:
- PromptForge web app is fully built and running at port 3000
- All features implemented: 6-step wizard, AI generation, CRUD, dark mode, responsive
- Tech stack: Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui, Prisma, Zustand, Framer Motion
- Database: SQLite with Prisma ORM
- AI: z-ai-web-dev-sdk for prompt generation
