# STANDARDS.md — Full Commit AI Coding Standards

_The rules we live by. Updated as we learn._

> "Write code like the next person to read it is a sleep-deprived version of you."

---

## Table of Contents

1. [Git & Version Control](#git--version-control)
2. [TypeScript](#typescript)
3. [React Components](#react-components)
4. [Styling & CSS](#styling--css)
5. [File & Code Organization](#file--code-organization)
6. [Naming Conventions](#naming-conventions)
7. [Functions & Logic](#functions--logic)
8. [Error Handling](#error-handling)
9. [Testing](#testing)
10. [Performance](#performance)
11. [Security](#security)
12. [API Design](#api-design)
13. [PR & Code Review](#pr--code-review)

---

## Git & Version Control

### Branching Strategy

**Early stage (small team, pre-production):**
- Work directly on `dev` branch — keep it moving fast
- `main` is always deployable

**Production-ready / live projects:**
- Strict branch-per-PR workflow
- Branch naming: `feat/short-description`, `fix/short-description`, `chore/short-description`
- No direct commits to `main` or `dev` — everything through PRs
- Squash merges to keep history clean

### Commit Conventions

- **Conventional commits:** `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`
- Present tense, imperative mood: "add feature" not "added feature"
- One logical change per commit — don't mix refactors with features
- Keep commits atomic — each should build and pass tests independently

```
feat: add project status badge component
fix: resolve date parsing in daily log viewer
chore: update dependencies and lock file
docs: add API endpoint documentation
refactor: extract validation logic into shared utility
test: add unit tests for slug generation
```

### PR Requirements

Every PR must include:

1. **Intent & Purpose** — What is this PR for? What problem does it solve?
2. **Product Requirements** — What is being done, in plain language
3. **Test Steps** — High-level manual test steps for reviewers to verify end-to-end
4. **Breaking Changes** — If any, called out explicitly

**Chunk the work:** If building a new page with two components, the components and their helpers come first (as separate commits or even separate PRs). Build bottom-up, not top-down.

---

## TypeScript

### Strictness

- `strict: true` always — non-negotiable
- **No `any`** unless absolutely unavoidable — if used, comment `// eslint-disable-next-line @typescript-eslint/no-explicit-any -- [reason]`
- Prefer `unknown` over `any` when the type is genuinely uncertain
- Enable `noUncheckedIndexedAccess` when practical

### Types & Interfaces

- Export types/interfaces from a central place per module
- Shared types live in `types/` — avoid inline type sprawl
- Props interfaces named `{ComponentName}Props`
- Use discriminated unions over boolean flags:

```typescript
// ✅ Good — one source of truth
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: Project[] }
  | { status: "error"; error: string };

// ❌ Bad — impossible states are possible
type RequestState = {
  isLoading: boolean;
  isError: boolean;
  data: Project[] | null;
  error: string | null;
};
```

### Validation

- Use **Zod** for all runtime validation (API inputs, form data, env vars)
- Co-locate schemas with their types: `const ProjectSchema = z.object({...})`
- Derive TypeScript types from Zod schemas: `type Project = z.infer<typeof ProjectSchema>`

---

## React Components

### Core Principles

1. **Components should be "dumb"** — only manage local state that is necessary for their own behavior
2. **Same input → same output** — props in, JSX out, as predictably as possible
3. **One component per file** — no exceptions
4. **Server Components by default** — only add `"use client"` when you need interactivity

### Props

- Always define a `{ComponentName}Props` interface — never inline
- Destructure props in the function signature
- Use sensible defaults where appropriate

```typescript
interface ProjectCardProps {
  project: Project;
  onStatusChange?: (status: ProjectStatus) => void;
  isCompact?: boolean;
}

export function ProjectCard({
  project,
  onStatusChange,
  isCompact = false,
}: ProjectCardProps) {
  // ...
}
```

### State Management

- Minimize local state — only what's needed for the component to function
- If a component needs more than 3-4 pieces of state, it's doing too much — extract a custom hook
- Avoid `useEffect` for derived state — use `useMemo` or compute during render
- Lift state up only when siblings genuinely need to share it

### Composition

- Prefer composition over configuration — use `children` and slots, not mega-props
- Extract reusable logic into custom hooks (`use{Feature}.ts`)
- Co-locate component-specific types in the same file; shared types in `types/`

---

## Styling & CSS

### Spacing Rules — The Golden Rule

> **A component controls spacing WITHIN itself (padding, gap between children). It NEVER pushes things outside of itself. The parent is responsible for spacing between siblings.**

```tsx
// ✅ Good — parent controls spacing between children
<div className="flex flex-col gap-4">
  <ProjectCard project={project1} />
  <ProjectCard project={project2} />
</div>

// ❌ Bad — component adds its own margin-bottom
function ProjectCard({ project }: ProjectCardProps) {
  return <div className="mb-4">...</div>;  // Don't do this!
}
```

### Layout

- **Flexbox + gap** is the default layout tool — use it everywhere
- **Grid** only when you genuinely have a 2D grid layout (not just columns)
- Mobile-first responsive: `default → md: → lg:`
- Use Tailwind's spacing scale — no magic numbers (`gap-4` not `gap-[17px]`)

### Tailwind Conventions

- Never use `!important` — if you need it, the architecture is wrong
- Use `cn()` (from `lib/utils.ts`) for conditional classes — no template literals
- Keep class lists readable — break long ones across lines with `cn()`

```typescript
// ✅ Good
<div className={cn(
  "flex items-center gap-2 rounded-lg border p-4",
  isActive && "border-primary bg-primary/5",
  isDisabled && "pointer-events-none opacity-50",
)} />

// ❌ Bad
<div className={`flex items-center gap-2 rounded-lg border p-4 ${isActive ? 'border-primary bg-primary/5' : ''}`} />
```

---

## File & Code Organization

### Project Structure

```
src/
├── app/                    # Next.js App Router (pages, layouts, API routes)
├── components/
│   ├── ui/                 # shadcn/ui primitives (auto-managed)
│   ├── layout/             # App shell components (Header, Footer, Sidebar)
│   └── {feature}/          # Feature-specific components
├── hooks/                  # Custom React hooks
├── lib/
│   ├── api/                # API client & fetchers
│   ├── constants/          # App-wide constants
│   ├── db/                 # Database schema & client
│   ├── services/           # Business logic
│   ├── validations/        # Zod schemas
│   └── utils.ts            # Utility functions
├── types/                  # Shared TypeScript types
└── __tests__/              # Test files (mirrors src/ structure)
```

### Imports

- **Absolute imports via `@/` always** — never relative `../../`
- Group imports in this order (with blank lines between groups):
  1. External libraries (`react`, `next`, third-party)
  2. Internal libraries (`@/lib/`, `@/hooks/`)
  3. Components (`@/components/`)
  4. Types (`@/types/`)
  5. Styles

```typescript
import { useState } from "react";
import Link from "next/link";
import { z } from "zod";

import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";

import type { Project } from "@/types";
```

### Barrel Exports

- Use `index.ts` files for component folders — cleaner imports
- Don't barrel-export everything — only the public API of a module

---

## Naming Conventions

### The Rule

> **Names should be so explicit that comments are unnecessary. Long is fine. Unclear is not.**

### Files

- Components: `PascalCase.tsx` → `ProjectStatusBadge.tsx`
- Hooks: `camelCase.ts` → `useProjectFilters.ts`
- Utils/services: `camelCase.ts` → `formatCurrency.ts`
- Types: `camelCase.ts` → `projectTypes.ts`
- Constants: `camelCase.ts` or `SCREAMING_SNAKE` for the values

### Variables & Functions

```typescript
// ✅ Good — explicit, self-documenting
const activeProjectCount = projects.filter(isProjectActive).length;
const formattedCreationDate = formatDate(project.createdAt);
function calculateMonthlyRecurringRevenue(subscriptions: Subscription[]): number {}
function isProjectOverdue(project: Project): boolean {}

// ❌ Bad — ambiguous, requires context
const count = projects.filter(p => p.s === "a").length;
const date = fmt(project.ca);
function calc(subs: any[]): number {}
function check(p: any): boolean {}
```

### Booleans

- Prefix with `is`, `has`, `should`, `can`: `isActive`, `hasPermission`, `shouldAutoSave`

### Event Handlers

- Prefix with `handle` in the component: `handleSubmit`, `handleStatusChange`
- Prefix with `on` in props: `onSubmit`, `onStatusChange`

---

## Functions & Logic

### Core Principles

- **Functions should do one thing** — if the name has "and" in it, split it
- **Max ~40-50 lines** — if longer, decompose into helpers
- **Early returns over nested conditionals** (guard clauses)
- **Pure functions whenever possible** — same input, same output, no side effects

### Functional Programming Paradigm

- Prefer `map`, `filter`, `reduce` over imperative loops
- Avoid mutation — use spread/destructuring for new objects/arrays
- Use composition: small functions that chain together

```typescript
// ✅ Good — functional, composable, readable
const activeProjectNames = projects
  .filter(isProjectActive)
  .map(getProjectName)
  .sort(alphabetical);

// ❌ Bad — imperative, mutating
const names = [];
for (let i = 0; i < projects.length; i++) {
  if (projects[i].status === "active") {
    names.push(projects[i].name);
  }
}
names.sort();
```

### Guard Clauses

```typescript
// ✅ Good — early returns, flat structure
function getProjectDisplayName(project: Project): string {
  if (!project) return "Unknown";
  if (project.clientName) return `${project.name} (${project.clientName})`;
  return project.name;
}

// ❌ Bad — nested, hard to follow
function getProjectDisplayName(project: Project): string {
  if (project) {
    if (project.clientName) {
      return `${project.name} (${project.clientName})`;
    } else {
      return project.name;
    }
  } else {
    return "Unknown";
  }
}
```

### Constants Over Magic Values

```typescript
// ✅ Good
const MAX_PROJECTS_PER_PAGE = 20;
const PROJECT_STATUS_ACTIVE = "active" as const;

// ❌ Bad
const projects = await getProjects(20);
if (project.status === "active") {}
```

---

## Error Handling

- **Never swallow errors silently** — at minimum, log them
- API routes always return typed error responses, not just status 500
- Use error boundaries per route segment, not just one at the root
- Validate inputs at the boundary (API routes, form handlers) — trust nothing

```typescript
// ✅ Good — typed error response
export async function POST(request: Request) {
  const parseResult = CreateProjectSchema.safeParse(await request.json());

  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parseResult.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const project = await createProject(parseResult.data);
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
```

---

## Testing

### Strategy

| Layer | Tool | When |
|-------|------|------|
| **Unit tests** | Vitest | All utility functions — **required** |
| **Component tests** | Vitest + React Testing Library | Key interactive components |
| **E2E tests** | Playwright | High-risk/high-value flows on production-ready projects |

### Unit Tests

- **All utility functions require unit tests** — no exceptions
- Test file location: `__tests__/` mirroring `src/` structure, or co-located as `{file}.test.ts`
- Test behavior, not implementation
- Use descriptive test names: `it("returns formatted date when given valid timestamp")`

```typescript
import { describe, it, expect } from "vitest";
import { generateSlug } from "@/lib/utils";

describe("generateSlug", () => {
  it("converts spaces to hyphens", () => {
    expect(generateSlug("My Project")).toBe("my-project");
  });

  it("removes special characters", () => {
    expect(generateSlug("Hello! @World#")).toBe("hello-world");
  });

  it("handles empty string", () => {
    expect(generateSlug("")).toBe("");
  });
});
```

### Component Tests

- Test user behavior, not component internals
- Use `screen.getByRole`, `getByText` — not `getByTestId` (accessibility-first)
- Don't test styling — test what the user sees and does

### E2E Tests

- Reserved for high-risk/high-value flows (checkout, auth, critical paths)
- Not required for every project — evaluate on a per-project basis
- Playwright preferred (faster, more reliable than Cypress)

---

## Performance

### Good Habits From Day One

- **Server Components by default** — minimize the client bundle
- **`next/image`** for all images — automatic optimization
- **Dynamic imports** (`next/dynamic`) for heavy components
- **`React.memo`** only when measured, not preemptively — premature optimization is the root of all evil
- Avoid prop drilling — but don't reach for context/state management until you need it

---

## Security

- **Environment variables** for all secrets — never hardcoded, never committed
- **`.env.local`** in `.gitignore` — always
- **Validate all API inputs** with Zod at the boundary
- **Sanitize user-generated content** before rendering — no raw `dangerouslySetInnerHTML` on untrusted input
- **HTTPS** in production — always

---

## API Design

- RESTful conventions: `GET /api/projects`, `POST /api/projects`, `PATCH /api/projects/[id]`
- Always validate request bodies with Zod schemas
- Return consistent response shapes: `{ data, error, success }`
- Use appropriate HTTP status codes (201 for created, 400 for bad input, etc.)

---

## PR & Code Review Checklist

Before submitting:

- [ ] Types pass (`pnpm typecheck`)
- [ ] Linter passes (`pnpm lint`)
- [ ] Formatter passes (`pnpm format:check`)
- [ ] Tests pass (`pnpm test`)
- [ ] No `any` types added without justification
- [ ] New utility functions have unit tests
- [ ] Components follow spacing rules (no external margin)
- [ ] Naming is explicit and self-documenting
- [ ] PR description includes intent, requirements, and test steps

---

_This is a living document. Update it as we learn. — Ted & JB, 2026-03-24_
