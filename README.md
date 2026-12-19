# TRUEMILLER Stack

A Next.js App Router starter with React, TypeScript, Tailwind CSS, Bun and Biome.

## Getting started

Install Node.js 26.15.1 and Bun 1.4.5, then run:

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). The starter also serves example sitemap XML at `/api/sitemap`.

## Commands

| Command               | Purpose                                                    |
| --------------------- | ---------------------------------------------------------- |
| `bun run check`       | Check formatting, lint and import order with Biome.        |
| `bun run check:write` | Apply formatting, import organisation and safe lint fixes. |
| `bun run lint`        | Run Biome's lint checks.                                   |
| `bun run format`      | Format source files with Biome.                            |
| `bun run typecheck`   | Generate Next.js route types and check TypeScript.         |
| `bun run build`       | Create a production build.                                 |
| `bun run start`       | Serve the production build.                                |

Husky runs `bun run check` before commits.

## Optional integrations

- [shadcn/ui for Next.js](https://ui.shadcn.com/docs/installation/next)
- [Prisma with Next.js](https://www.prisma.io/docs/guides/nextjs)
- [Auth.js with Prisma](https://authjs.dev/getting-started/adapters/prisma)
