# BrandFlow Client

Next.js frontend for the AI Content & Social Media Generator.

## Tech stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- shadcn/ui-style components
- axios, react-hook-form + zod, sonner, lucide-react, next-themes

## Setup

1. Copy environment file:

```bash
cp .env.local.example .env.local
```

2. Install dependencies:

```bash
npm install
```

3. Ensure the Flask API is running at `http://127.0.0.1:5000` (see `../api/README.md`).

4. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

### Public
- `/` — landing page
- `/auth/login`, `/auth/register`

### Creator (requires `creator` role)
- `/dashboard`, `/profile`, `/generate`, `/content`, `/content/[id]`
- `/campaigns`, `/campaigns/[id]`, `/campaigns/new`
- `/brand-profiles`, `/brand-profiles/new`
- `/schedule`, `/schedule/[id]`
- `/tools/script-to-captions`, `/tools/hashtags`

### Admin (requires `admin` role)
- `/admin/dashboard`
- `/admin/users`, `/admin/platforms`, `/admin/content-requests`, `/admin/scheduled-posts`
- Each entity has list, new, detail `[id]`, and edit `[id]/edit` pages

## Auth

JWT tokens are stored in `localStorage` (`access_token`, `user`). The axios client attaches `Authorization: Bearer` on every request.

## Demo accounts

After running `api/seed.py`:

| Email | Password | Role |
|-------|----------|------|
| admin@contentgen.test | Admin123 | admin |
| priya@contentgen.test | ChangeMe123 | creator |
| kevin@contentgen.test | ChangeMe123 | creator |

## Build

```bash
npm run build
npm start
```
