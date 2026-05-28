# PromptForge — AI System Prompt Generator

> Craft professional, production-ready AI system prompts through a guided visual wizard — no technical expertise required.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-6-2d3748?logo=prisma)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)
- [State Management](#state-management)
- [Wizard Steps](#wizard-steps)
- [UI Components Used](#ui-components-used)
- [Custom CSS Animations](#custom-css-animations)
- [Color System](#color-system)
- [Theme System](#theme-system)
- [Configuration Files](#configuration-files)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

PromptForge is an MNC-level web application designed for non-technical business owners, entrepreneurs, startup founders, and teams who need to generate high-quality AI system prompts but lack prompt engineering expertise. The application provides a guided 6-step wizard that progressively collects business context, AI role definition, personality preferences, knowledge constraints, and output format specifications. It then uses AI (via z-ai-web-dev-sdk) to craft a professional, production-ready system prompt that can be copied, saved, downloaded, or regenerated.

The entire application is built as a single-page app with a responsive design that works seamlessly across desktop, tablet, and mobile devices. It includes dark mode support, glassmorphism UI effects, CSS-driven animations, and a persistent prompt library powered by SQLite.

---

## Problem Statement

Creating effective AI system prompts is a specialized skill. Business owners and non-technical users often struggle with:

- **Not knowing what to include** — System prompts need specific structure: role definition, tone, constraints, output format, and more. Missing any piece leads to poor AI behavior.
- **Vague instructions** — Non-technical users tend to write ambiguous prompts like "Be a helpful assistant," which produces generic, unhelpful AI responses.
- **No iterative process** — There's no guided approach to building prompts step by step; users stare at a blank text field.
- **No persistence** — Once a prompt is written, it's often lost in chat history or Notion docs with no proper library management.
- **Inconsistent quality** — Different team members write prompts differently, leading to inconsistent AI behavior across the organization.

---

## Solution

PromptForge solves these problems by providing:

1. **A guided wizard** — 6 clear steps that ask the right questions in the right order, ensuring no critical detail is missed.
2. **Visual input controls** — Dropdowns, pill buttons, sliders, toggle switches, and format cards replace free-text where possible, reducing ambiguity.
3. **AI-powered generation** — The collected inputs are sent to an AI model that crafts a polished, professional system prompt incorporating all specifications.
4. **Live preview** — Users see their prompt take shape in real-time as they fill each step, providing immediate feedback.
5. **Persistent library** — Every generated prompt can be saved, favorited, reloaded, and edited, creating an organizational knowledge base.
6. **Export options** — Copy to clipboard, download as .txt, or regenerate for quick iteration.

---

## Features

### Core Features

| Feature | Description |
|---------|-------------|
| 6-Step Guided Wizard | Progressive form that collects business context, AI role, personality, constraints, and output preferences |
| AI-Powered Generation | Backend integration with z-ai-web-dev-sdk to craft polished system prompts from user inputs |
| Live Preview Panel | Real-time template preview that updates as you fill each wizard step |
| Editable Output | Full-text editing of the AI-generated prompt before saving |
| Dark Mode | Complete light/dark theme support with system preference detection |

### Prompt Management

| Feature | Description |
|---------|-------------|
| Save to Library | Persist prompts to SQLite database with full metadata (industry, tone, format, etc.) |
| Copy to Clipboard | One-click copy for immediate use in any AI tool |
| Download as .txt | Export prompts as plain text files |
| Regenerate | Quickly iterate with re-generation using the same or modified inputs |
| Favorite Prompts | Star your best prompts for quick access |
| Load & Edit | Reload any saved prompt back into the wizard for modification |
| Delete Prompts | Remove unwanted prompts with confirmation |

### UI/UX Features

| Feature | Description |
|---------|-------------|
| Responsive Design | Optimized layouts for mobile (1 col), tablet (2 col), and desktop (5 col grid) |
| Glassmorphism | Sticky glass header with backdrop blur and semi-transparent background |
| CSS Animations | Smooth fade-in step transitions, pulse-glow on generating, gradient animations |
| Toast Notifications | Sonner-powered feedback for all user actions (save, copy, delete, errors) |
| Custom Scrollbar | Styled scrollbar in preview panel for consistent cross-browser appearance |
| Step Navigation | Click any step indicator to jump directly to that step |
| Sticky Preview | Preview panel stays visible while scrolling the wizard form |

---

## Tech Stack

### Core Framework

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | ^16.1.1 | React framework with App Router, SSR, API routes |
| React | ^19.0.0 | UI library with hooks, concurrent features |
| React DOM | ^19.0.0 | DOM rendering |
| TypeScript | ^5 | Static type checking |

### Styling & UI

| Technology | Version | Purpose |
|-----------|---------|---------|
| Tailwind CSS | ^4 | Utility-first CSS framework |
| @tailwindcss/postcss | ^4 | PostCSS integration for Tailwind |
| tailwindcss-animate | ^1.0.7 | Animation utilities for Tailwind |
| tw-animate-css | ^1.3.5 | Additional CSS animation library |
| shadcn/ui | Latest | Component library built on Radix UI |
| Lucide React | ^0.525.0 | Icon library |
| next-themes | ^0.4.6 | Dark/light theme management |
| Sonner | ^2.0.6 | Toast notification library |

### Database & ORM

| Technology | Version | Purpose |
|-----------|---------|---------|
| Prisma | ^6.11.1 | TypeScript ORM |
| @prisma/client | ^6.11.1 | Generated Prisma client |
| SQLite | Built-in | Lightweight file-based database |

### State Management

| Technology | Version | Purpose |
|-----------|---------|---------|
| Zustand | ^5.0.6 | Lightweight client-side state management |

### AI Integration

| Technology | Version | Purpose |
|-----------|---------|---------|
| z-ai-web-dev-sdk | ^0.0.17 | AI chat completion API (backend only) |

### Form & Validation

| Technology | Version | Purpose |
|-----------|---------|---------|
| React Hook Form | ^7.60.0 | Form state management |
| @hookform/resolvers | ^5.1.1 | Validation resolvers |
| Zod | ^4.0.2 | Schema validation |

### Additional Libraries

| Technology | Version | Purpose |
|-----------|---------|---------|
| Framer Motion | ^12.23.2 | Animation library (installed, CSS animations used instead for performance) |
| date-fns | ^4.1.0 | Date formatting utilities |
| uuid | ^11.1.0 | Unique ID generation |
| sharp | ^0.34.3 | Image processing |
| recharts | ^2.15.4 | Chart library |
| react-markdown | ^10.1.0 | Markdown rendering |
| cmdk | ^1.1.1 | Command palette component |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    page.tsx (React SPA)                      ││
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  ││
│  │  │  Header   │ │  Hero    │ │Features  │ │ Prompt Builder│  ││
│  │  └──────────┘ └──────────┘ └──────────┘ │ ┌───────────┐ │  ││
│  │                                          │ │ 6-Step    │ │  ││
│  │  ┌──────────┐ ┌──────────┐              │ │ Wizard    │ │  ││
│  │  │ History  │ │  Footer  │              │ └───────────┘ │  ││
│  │  └──────────┘ └──────────┘              │ ┌───────────┐ │  ││
│  │                                          │ │  Live     │ │  ││
│  │  State: Zustand (prompt-store.ts)        │ │  Preview  │ │  ││
│  │  Theme: next-themes                      │ └───────────┘ │  ││
│  │  Toasts: Sonner                          └───────────────┘  ││
│  └─────────────────────────────────────────────────────────────┘│
│                            │ fetch()                             │
└────────────────────────────┼────────────────────────────────────┘
                             │
                     ┌───────▼───────┐
                     │  Next.js API  │
                     │   Routes      │
                     └───────┬───────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
     ┌────────▼──────┐ ┌────▼─────┐ ┌──────▼──────┐
     │ /api/generate │ │/api/     │ │/api/prompts/│
     │               │ │prompts   │ │  [id]       │
     │ z-ai-web-dev- │ │          │ │             │
     │ sdk (AI)      │ │ Prisma   │ │ Prisma      │
     │               │ │ (CRUD)   │ │ (DEL/PATCH) │
     └───────────────┘ └────┬─────┘ └──────┬──────┘
                           │              │
                     ┌─────▼──────────────▼─────┐
                     │     SQLite Database       │
                     │   (db/custom.db)          │
                     │   Prompt table            │
                     └───────────────────────────┘
```

### Data Flow

1. **User fills wizard** → Zustand store updates each field in real-time
2. **Live preview** reads Zustand state and renders template preview instantly (no API call)
3. **User clicks Generate** → POST `/api/generate` with all wizard fields → z-ai-web-dev-sdk crafts prompt → returns generated text
4. **User edits result** → Zustand `generatedPrompt` field updates
5. **User clicks Save** → POST `/api/prompts` → Prisma creates record in SQLite
6. **History section** → GET `/api/prompts` → Prisma fetches all records → renders card grid

---

## Project Structure

```
promptforge/
├── prisma/
│   └── schema.prisma                 # Prisma schema defining Prompt model
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/
│   │   │   │   └── route.ts         # POST - AI prompt generation (z-ai-web-dev-sdk)
│   │   │   └── prompts/
│   │   │       ├── route.ts         # GET - List all, POST - Create new
│   │   │       └── [id]/
│   │   │           └── route.ts     # DELETE - Remove, PATCH - Update (favorite)
│   │   ├── globals.css              # Tailwind imports, CSS variables, custom animations
│   │   ├── layout.tsx               # Root layout: fonts, ThemeProvider, Toaster
│   │   └── page.tsx                 # Main SPA: Header, Hero, Features, Builder, History, Footer
│   ├── components/
│   │   └── ui/                      # shadcn/ui components (50+ files)
│   │       ├── accordion.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── checkbox.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── slider.tsx
│   │       ├── switch.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       ├── toaster.tsx
│   │       ├── sonner.tsx
│   │       └── ... (50+ more components)
│   ├── hooks/
│   │   ├── use-mobile.ts           # Mobile device detection hook
│   │   └── use-toast.ts            # Toast notification hook
│   └── lib/
│       ├── db.ts                    # Prisma client singleton (prevents hot-reload duplicates)
│       ├── prompt-store.ts          # Zustand store for wizard state (16 fields + 7 actions)
│       └── utils.ts                 # cn() utility for Tailwind class merging
├── db/
│   └── custom.db                    # SQLite database file (auto-created)
├── public/
│   ├── logo.svg                     # App logo
│   └── robots.txt                   # Search engine directives
├── .env                             # Environment variables (DATABASE_URL)
├── bun.lock                         # Bun lockfile
├── Caddyfile                        # Reverse proxy config (gateway support)
├── components.json                  # shadcn/ui configuration
├── eslint.config.mjs                # ESLint configuration
├── next.config.ts                   # Next.js configuration
├── package.json                     # Project manifest and scripts
├── postcss.config.mjs               # PostCSS configuration
├── tailwind.config.ts               # Tailwind CSS configuration
└── tsconfig.json                    # TypeScript configuration
```

---

## Getting Started

### Prerequisites

| Requirement | Minimum Version | Recommended |
|-------------|----------------|-------------|
| Node.js | >= 18.x | 20.x LTS |
| Bun | >= 1.x | Latest |
| npm/yarn/pnpm | Any | bun (preferred) |

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd promptforge

# 2. Install dependencies
bun install
# or: npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and set DATABASE_URL (see Environment Variables section)

# 4. Push database schema
bun run db:push
# or: npx prisma db push

# 5. Generate Prisma client
bun run db:generate
# or: npx prisma generate

# 6. Start the development server
bun run dev
# or: npm run dev
```

The app will be available at `http://localhost:3000`.

### Quick Start (One Command)

```bash
bun install && bun run db:push && bun run dev
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
# Database connection string (SQLite)
# The file path is relative to the prisma/ directory
DATABASE_URL="file:../db/custom.db"
```

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | Yes | — | Prisma connection string for SQLite database |

---

## Database Schema

The application uses a single `Prompt` table managed by Prisma ORM with SQLite.

```prisma
model Prompt {
  id                String   @id @default(cuid())    // Auto-generated unique ID (cuid)
  title             String                           // Auto-generated from role + industry
  industry          String                           // Selected industry (15 options)
  companySize       String                           // Company size range (5 options)
  audience          String                           // Target audience description
  aiRole            String                           // AI assistant role name
  objective         String                           // Primary objective of the AI
  responsibilities  String                           // Key responsibilities (one per line)
  tone              String                           // Communication tone (7 options)
  formality         String                           // Formality level: casual/balanced/formal
  verbosity         String                           // Communication style: concise/balanced/detailed
  expertise         String                           // Required domain expertise
  dos               String                           // Must-do list (one per line)
  donts             String                           // Must-not-do list (one per line)
  ethicalGuidelines String                           // Ethical constraints
  outputFormat      String                           // Response format (6 options)
  structure         String                           // Output structure description
  includeExamples   Boolean  @default(false)         // Whether to include example responses
  generatedPrompt   String                           // The AI-generated system prompt text
  isFavorite        Boolean  @default(false)         // User favorite flag
  createdAt         DateTime @default(now())         // Creation timestamp
  updatedAt         DateTime @updatedAt              // Last update timestamp
}
```

### Field Details

| Field | Type | Wizard Step | Input Type | Options/Notes |
|-------|------|-------------|------------|---------------|
| `industry` | String | 1 | Select dropdown | Technology, Healthcare, Finance, Education, Retail, Manufacturing, Legal, Real Estate, Marketing, Hospitality, Consulting, Media, Government, Non-Profit, Other |
| `companySize` | String | 1 | Button group | 1-10, 11-50, 51-200, 201-1000, 1000+ |
| `audience` | String | 1 | Text input | Free text (e.g., "Small business owners") |
| `aiRole` | String | 2 | Text input | Free text (e.g., "Customer Support Assistant") |
| `objective` | String | 2 | Textarea | Free text, multi-line |
| `responsibilities` | String | 2 | Textarea | One responsibility per line |
| `tone` | String | 3 | Pill buttons | Professional, Friendly, Authoritative, Casual, Empathetic, Witty, Academic |
| `formality` | String | 3 | Slider | casual (0-33), balanced (34-66), formal (67-100) |
| `verbosity` | String | 3 | Card selector | concise, balanced, detailed |
| `expertise` | String | 4 | Textarea | Domain knowledge required |
| `dos` | String | 4 | Textarea | One must-do per line |
| `donts` | String | 4 | Textarea | One must-not-do per line |
| `ethicalGuidelines` | String | 4 | Textarea | Ethical constraints |
| `outputFormat` | String | 5 | Card selector | plain-text, markdown, json, structured, bullet-points, numbered-list |
| `structure` | String | 5 | Textarea | Output structure description |
| `includeExamples` | Boolean | 5 | Toggle switch | true/false |
| `generatedPrompt` | String | 6 | Editable textarea | AI-generated, user can modify |
| `isFavorite` | Boolean | — | Star button | true/false |

---

## API Documentation

### POST /api/generate

Generates an AI system prompt using z-ai-web-dev-sdk based on the wizard inputs.

**URL:** `/api/generate`
**Method:** `POST`
**Content-Type:** `application/json`

**Request Body:**

```json
{
  "industry": "Technology",
  "companySize": "11-50",
  "audience": "Software Developers",
  "aiRole": "Code Review Assistant",
  "objective": "Review pull requests for best practices and potential bugs",
  "responsibilities": "Review PRs for code quality\nSuggest improvements\nIdentify security vulnerabilities",
  "tone": "Professional",
  "formality": "balanced",
  "verbosity": "detailed",
  "expertise": "Software engineering, design patterns, security",
  "dos": "Always cite specific documentation\nExplain reasoning behind suggestions",
  "donts": "Never rewrite code without explanation\nDon't dismiss approaches without analysis",
  "ethicalGuidelines": "Respect all coding styles and preferences",
  "outputFormat": "markdown",
  "structure": "Start with summary, then detailed findings, end with recommendations",
  "includeExamples": true
}
```

**Success Response (200):**

```json
{
  "prompt": "You are a Code Review Assistant for a Technology company with 11-50 employees, primarily serving Software Developers..."
}
```

**Error Response (500):**

```json
{
  "error": "Failed to generate prompt"
}
```

**AI System Instruction:** The endpoint uses a specialized system prompt that instructs the AI to act as an expert prompt engineer, generating comprehensive, well-structured system prompts that are specific, actionable, and production-ready. The temperature is set to 0.7 for creative but focused output.

---

### GET /api/prompts

Returns all saved prompts ordered by creation date (newest first).

**URL:** `/api/prompts`
**Method:** `GET`

**Success Response (200):**

```json
[
  {
    "id": "clx1abc2d0001l5n8p9q2r3st",
    "title": "Customer Support Assistant - Technology",
    "industry": "Technology",
    "companySize": "51-200",
    "audience": "End users",
    "aiRole": "Customer Support Assistant",
    "objective": "Resolve customer issues efficiently",
    "responsibilities": "Answer queries\nEscalate complex issues",
    "tone": "Friendly",
    "formality": "balanced",
    "verbosity": "balanced",
    "expertise": "Product knowledge, troubleshooting",
    "dos": "Always be empathetic",
    "donts": "Never share internal data",
    "ethicalGuidelines": "Respect user privacy",
    "outputFormat": "plain-text",
    "structure": "Greeting, solution, follow-up",
    "includeExamples": false,
    "generatedPrompt": "You are a Customer Support Assistant...",
    "isFavorite": true,
    "createdAt": "2025-01-15T10:30:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  }
]
```

**Error Response (500):**

```json
{
  "error": "Failed to fetch prompts"
}
```

---

### POST /api/prompts

Creates a new saved prompt record.

**URL:** `/api/prompts`
**Method:** `POST`
**Content-Type:** `application/json`

**Request Body:** All Prompt model fields (see Database Schema).

**Success Response (200):** Returns the created prompt object with auto-generated `id`, `createdAt`, `updatedAt`.

**Error Response (500):**

```json
{
  "error": "Failed to save prompt"
}
```

**Title Auto-Generation:** If `aiRole` is provided, title is formatted as `"{aiRole} - {industry || 'General'}"`. Otherwise, `"Prompt - {current date}"`.

---

### DELETE /api/prompts/[id]

Deletes a saved prompt by its ID.

**URL:** `/api/prompts/{id}`
**Method:** `DELETE`

**Success Response (200):**

```json
{
  "success": true
}
```

**Error Response (500):**

```json
{
  "error": "Failed to delete prompt"
}
```

---

### PATCH /api/prompts/[id]

Updates a saved prompt's fields (currently used for toggling `isFavorite`).

**URL:** `/api/prompts/{id}`
**Method:** `PATCH`
**Content-Type:** `application/json`

**Request Body:**

```json
{
  "isFavorite": true
}
```

**Success Response (200):** Returns the updated prompt object.

**Error Response (500):**

```json
{
  "error": "Failed to update prompt"
}
```

---

## State Management

The application uses **Zustand** for centralized client-side state management. The store is defined in `src/lib/prompt-store.ts`.

### Store Interface

```typescript
interface WizardState {
  // Current wizard step (1-6)
  currentStep: number;

  // Step 1: Business Context
  industry: string;       // Selected industry
  companySize: string;    // Company size range
  audience: string;       // Target audience

  // Step 2: AI Role & Purpose
  aiRole: string;          // AI assistant role name
  objective: string;       // Primary objective
  responsibilities: string; // Key responsibilities (one per line)

  // Step 3: Personality & Tone
  tone: string;           // Communication tone
  formality: string;      // Formality level: 'casual' | 'balanced' | 'formal'
  verbosity: string;      // Communication style: 'concise' | 'balanced' | 'detailed'

  // Step 4: Knowledge & Constraints
  expertise: string;      // Domain expertise required
  dos: string;            // Must-do list (one per line)
  donts: string;          // Must-not-do list (one per line)
  ethicalGuidelines: string; // Ethical constraints

  // Step 5: Output Preferences
  outputFormat: string;   // Response format
  structure: string;      // Output structure description
  includeExamples: boolean; // Whether to include examples

  // Step 6: Generation
  generatedPrompt: string; // AI-generated prompt text (editable)
  isGenerating: boolean;   // Loading state during generation

  // Actions
  setField: (field: string, value: unknown) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  reset: () => void;
  setGeneratedPrompt: (prompt: string) => void;
  setIsGenerating: (val: boolean) => void;
  getAllFields: () => Record<string, unknown>;
}
```

### Default Values

```typescript
const initialState = {
  currentStep: 1,
  industry: '',
  companySize: '',
  audience: '',
  aiRole: '',
  objective: '',
  responsibilities: '',
  tone: '',
  formality: 'balanced',    // Default to balanced
  verbosity: 'balanced',    // Default to balanced
  expertise: '',
  dos: '',
  donts: '',
  ethicalGuidelines: '',
  outputFormat: '',
  structure: '',
  includeExamples: false,
  generatedPrompt: '',
  isGenerating: false,
};
```

### Actions

| Action | Description |
|--------|-------------|
| `setField(field, value)` | Update any wizard field by name (dynamic key) |
| `nextStep()` | Increment currentStep (max: 6) |
| `prevStep()` | Decrement currentStep (min: 1) |
| `setStep(step)` | Jump to any step directly (1-6) |
| `reset()` | Reset all fields to initialState |
| `setGeneratedPrompt(prompt)` | Set the AI-generated prompt text |
| `setIsGenerating(val)` | Toggle generation loading state |
| `getAllFields()` | Return all 16 wizard fields as an object (excludes currentStep, generatedPrompt, isGenerating) |

---

## Wizard Steps

### Step 1: Business Context

Collects information about the user's business environment to tailor the prompt appropriately.

| Field | Input Type | Options | Required |
|-------|-----------|---------|----------|
| Industry | Select dropdown | 15 industries (Technology, Healthcare, Finance, Education, Retail, Manufacturing, Legal, Real Estate, Marketing, Hospitality, Consulting, Media, Government, Non-Profit, Other) | No |
| Company Size | Button group (5 options) | 1-10, 11-50, 51-200, 201-1000, 1000+ | No |
| Target Audience | Text input | Free text | No |

### Step 2: AI Role & Purpose

Defines what the AI assistant should do and what it's responsible for.

| Field | Input Type | Placeholder | Required |
|-------|-----------|-------------|----------|
| AI Role | Text input | "e.g., Customer Support Assistant, Data Analyst..." | No |
| Primary Objective | Textarea (3 rows) | "What is the main goal this AI should accomplish?" | No |
| Key Responsibilities | Textarea (4 rows) | "One per line" format | No |

### Step 3: Personality & Tone

Controls how the AI communicates with users.

| Field | Input Type | Options | Default |
|-------|-----------|---------|---------|
| Tone | Pill buttons (7 options) | Professional, Friendly, Authoritative, Casual, Empathetic, Witty, Academic | None |
| Formality Level | Slider (0-100) | Casual (0-33), Balanced (34-66), Formal (67-100) | 50 (Balanced) |
| Communication Style | Card selector (3 options) | Concise, Balanced, Detailed | Balanced |

### Step 4: Knowledge & Constraints

Defines the AI's knowledge boundaries and behavioral rules.

| Field | Input Type | Placeholder | Required |
|-------|-----------|-------------|----------|
| Domain Expertise | Textarea (2 rows) | "e.g., Financial regulations, Medical terminology..." | No |
| Must Do | Textarea (3 rows) | "One per line" format | No |
| Must Not Do | Textarea (3 rows) | "One per line" format | No |
| Ethical Guidelines | Textarea (2 rows) | "Ethical considerations..." | No |

### Step 5: Output Preferences

Controls the format and structure of AI responses.

| Field | Input Type | Options | Required |
|-------|-----------|---------|----------|
| Output Format | Card selector (6 options) | Plain Text, Markdown, JSON, Structured, Bullet Points, Numbered List | No |
| Structure Description | Textarea (2 rows) | "e.g., Start with summary, then sections..." | No |
| Include Examples | Toggle switch | true/false | false (default) |

### Step 6: Generate & Refine

The final step where the AI generates the prompt and the user can edit, save, copy, or download it.

**States:**
1. **Idle** — Shows "Ready to Generate" CTA with generate button
2. **Generating** — Shows loading spinner with pulse-glow animation
3. **Generated** — Shows editable textarea with action buttons (Copy, Save, Download, Regenerate)

---

## UI Components Used

All components from shadcn/ui (New York style) located in `src/components/ui/`:

| Component | Usage in PromptForge |
|-----------|---------------------|
| Button | Navigation, actions, size selectors, tone pills |
| Card | Feature cards, wizard container, preview panel, history cards |
| CardContent | Card body content |
| CardDescription | Feature descriptions |
| CardHeader | Card header with icon and title |
| CardTitle | Section titles |
| Input | Text inputs (audience, AI role) |
| Textarea | Multi-line inputs (objective, responsibilities, expertise, etc.) |
| Label | Form field labels |
| Select | Industry dropdown |
| SelectTrigger | Dropdown trigger |
| SelectValue | Selected value display |
| SelectContent | Dropdown content |
| SelectItem | Individual dropdown options |
| Slider | Formality level control |
| Switch | Include examples toggle |
| Badge | Feature badges, step indicators, format labels |
| Separator | Section dividers |
| ScrollArea | Live preview panel scrolling |
| Sonner/Toaster | Toast notifications (save, copy, delete, errors) |

---

## Custom CSS Animations

Defined in `src/app/globals.css`:

| Animation | CSS Class | Duration | Usage |
|-----------|-----------|----------|-------|
| Gradient Shift | `.animate-gradient` | 8s infinite | Hero section background gradient animation |
| Float | `.animate-float` | 6s infinite | Decorative floating orbs in hero |
| Shimmer | `.animate-shimmer` | 2s infinite | Loading shimmer effect |
| Pulse Glow | `.animate-pulse-glow` | 2s infinite | AI generation loading indicator |
| Fade In | `.animate-in fade-in` | 200ms | Wizard step transitions |
| Custom Scrollbar | `.custom-scrollbar` | — | Styled scrollbar for preview panel |

### Glassmorphism

```css
.glass {
  background: oklch(1 0 0 / 70%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid oklch(1 0 0 / 20%);
}
.dark .glass {
  background: oklch(0.2 0 0 / 70%);
  border: 1px solid oklch(1 0 0 / 10%);
}
```

Used on the sticky header for a frosted glass effect.

---

## Color System

The application uses **oklch** color space for consistent, perceptually uniform colors.

### Primary Palette

| Role | Light Mode | Dark Mode | Usage |
|------|-----------|-----------|-------|
| Primary | Emerald-600 | Emerald-400 | Buttons, active states, accents |
| Secondary | Teal-600 | Teal-300 | Gradients, secondary actions |
| Accent | Amber-500 | Amber-400 | Feature highlights, warnings |
| Background | White (#FFF) | Near-black (oklch 0.145) | Page background |
| Card | White (#FFF) | Dark gray (oklch 0.205) | Card backgrounds |
| Muted | Light gray (oklch 0.97) | Dark gray (oklch 0.269) | Inactive elements |

### Gradient Usage

| Element | Gradient |
|---------|---------|
| Logo | `from-emerald-500 to-teal-600` |
| CTA Button | `from-emerald-600 to-teal-600` |
| Hero Background | `from-emerald-50 via-teal-50 to-amber-50` |
| Step Indicator Active | `from-emerald-500 to-teal-600` |
| Feature Icon 1 | `from-emerald-500 to-emerald-600` |
| Feature Icon 2 | `from-teal-500 to-teal-600` |
| Feature Icon 3 | `from-amber-500 to-amber-600` |

---

## Theme System

The application uses `next-themes` for dark mode support with the following configuration:

```tsx
<ThemeProvider
  attribute="class"          // Adds "dark" class to <html>
  defaultTheme="system"      // Follows OS preference on first visit
  enableSystem               // Enables system preference detection
  disableTransitionOnChange  // Prevents flash during theme switch
>
```

### How It Works

1. On first load, the theme defaults to the user's OS preference (`system`)
2. Clicking the sun/moon icon in the header toggles between `light` and `dark`
3. The `dark` class is added/removed from the `<html>` element
4. Tailwind's `dark:` variant applies dark mode styles via `@custom-variant dark (&:is(.dark *))`
5. CSS variables in `globals.css` switch between `:root` (light) and `.dark` (dark) values

---

## Configuration Files

### next.config.ts

```typescript
const nextConfig: NextConfig = {
  output: "standalone",         // Enables standalone build for Docker deployment
  typescript: {
    ignoreBuildErrors: true,    // Skip TypeScript errors during build
  },
  reactStrictMode: false,       // Disabled for performance
};
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "module": "esnext",
    "moduleResolution": "bundler",
    "strict": true,
    "noImplicitAny": false,
    "jsx": "react-jsx",
    "paths": {
      "@/*": ["./src/*"]       // Path alias for clean imports
    }
  }
}
```

### tailwind.config.ts

- Dark mode: `class` strategy
- Content: `./pages/**`, `./components/**`, `./app/**`
- Plugins: `tailwindcss-animate`
- Extended colors using CSS variables (HSL)
- Extended border radius using `--radius` variable

### Caddyfile

Configured for sandbox deployment with:
- Default reverse proxy to `localhost:3000`
- `XTransformPort` query parameter support for multi-service routing

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server on port 3000 with log output |
| `bun run build` | Build for production (standalone output) |
| `bun run start` | Start production server from standalone build |
| `bun run lint` | Run ESLint checks on all files |
| `bun run db:push` | Push Prisma schema changes to SQLite database |
| `bun run db:generate` | Generate Prisma client from schema |
| `bun run db:migrate` | Create and apply database migrations |
| `bun run db:reset` | Reset database (deletes all data) |

---

## Deployment

### Production Build

```bash
bun run build
```

This creates a standalone build in `.next/standalone/` with static assets copied to `.next/standalone/public/`.

### Docker Deployment

The `output: "standalone"` configuration in `next.config.ts` enables optimized Docker deployments:

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### Environment Setup

Ensure the following environment variable is set in production:

```env
DATABASE_URL="file:../db/custom.db"
```

Run `npx prisma db push` before starting the server to ensure the database schema is up to date.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode conventions
- Use shadcn/ui components for all UI elements
- Maintain responsive design across all breakpoints
- Test dark mode for all new features
- Run `bun run lint` before committing

---

## License

MIT License. See [LICENSE](LICENSE) for details.
