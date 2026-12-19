# TRUEMILLER Stack

A Next.js App Router starter with React, TypeScript, Tailwind CSS, Bun and Biome.

## Getting started

Install Node.js 26.15.1 and Bun 1.4.5, then run:

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000).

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

Husky runs `bun run check` before commits. GitHub Actions runs a frozen install, Biome and the production build on pull requests and pushes to `master`.

## Site metadata

Set `SITE_URL` to your public site origin before building for production. For local testing, set it in `.env.local`.

```dotenv
SITE_URL=https://your-domain.com
```

With `SITE_URL` set, the home page has a canonical URL, `/sitemap.xml` lists the home page and `/robots.txt` points crawlers to the sitemap. Set the variable only for builds you want crawlers to access. With no site URL, the sitemap is empty and `robots.txt` disallows crawling.

Update the site title and description in `app/layout.tsx`. Add new public pages to `app/sitemap.ts` as the site grows.

## Optional integrations

- [shadcn/ui for Next.js](https://ui.shadcn.com/docs/installation/next)
- [Prisma with Next.js](https://www.prisma.io/docs/guides/nextjs)
- [Auth.js with Prisma](https://authjs.dev/getting-started/adapters/prisma)
- [schema-dts for typed JSON-LD](https://github.com/google/schema-dts)
