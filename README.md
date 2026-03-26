# Full Commit Starter 🏂

A Next.js project template by [Full Commit AI](https://github.com/fullcommitai).

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router + Turbopack)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Package Manager:** [pnpm](https://pnpm.io/)

## Getting Started

```bash
# Install dependencies
pnpm install

# Start dev server (with Turbopack)
pnpm dev

# Open http://localhost:3000
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with Turbopack |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint with auto-fix |
| `pnpm format` | Format code with Prettier |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm check` | Run all checks (lint + format + types) |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages & layouts
│   ├── globals.css       # Global styles + Tailwind
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── layout/           # Layout components (Header, Footer)
│   ├── common/           # Shared app components
│   └── ui/               # shadcn/ui components (auto-generated)
├── hooks/                # Custom React hooks
├── lib/
│   ├── api/              # API client & utilities
│   ├── constants/        # App-wide constants
│   └── utils.ts          # Utility functions (cn, etc.)
└── types/                # Shared TypeScript types
```

## Adding shadcn/ui Components

```bash
pnpm dlx shadcn@latest add [component-name]
```

Browse available components at [ui.shadcn.com](https://ui.shadcn.com/).

## Deployment

Optimized for [Vercel](https://vercel.com):

```bash
vercel
```

## License

Private — Full Commit AI
