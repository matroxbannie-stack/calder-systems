# Calder Systems

Marketing website and inquiry console for Calder Systems, a founder-led software engineering firm.

## Tech stack

- Next.js 15 (App Router, TypeScript, `src` directory)
- Tailwind CSS v4
- Framer Motion
- Prisma 6 with PostgreSQL (Neon)
- Zod 4 for validation
- Nodemailer for email
- Deployed on Vercel

## Requirements

- Node.js 20 or newer
- A PostgreSQL database (a free Neon project works well)

## Getting started

```bash
npm install
cp .env.example .env
npx prisma db push
npx prisma db seed
npm run dev
```

On Windows CMD, use `copy .env.example .env` instead of `cp`. If there is no `.env.example`, create `.env` by hand using the variables below.

Open http://localhost:3000.

## Environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
ADMIN_ACCESS_KEY="a-long-random-secret"

SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_USER="your-smtp-user"
SMTP_PASSWORD="your-smtp-password"
```

Never commit `.env` to Git.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `ADMIN_ACCESS_KEY` | Secret key used to sign in to the CEO Console at `/admin` |
| `SMTP_*` | Mail server used to send inquiry notifications |

Check `src/lib/mailer.ts` for the exact SMTP variable names your build expects.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npx prisma db push` | Sync the Prisma schema to the database |
| `npx prisma db seed` | Load the sample case studies |
| `npx prisma studio` | Browse the database in the browser |

## Project structure

```
src/
  app/            Pages and API routes
  components/     Shared and section components
  config/         Site-wide settings (site.ts)
  lib/            Database, mailer, auth and validation
prisma/           Schema and seed script
```

## Pages

- `/` Home
- `/services`, `/industries`, `/process`, `/about`
- `/work` and `/work/[slug]` Case studies from the database
- `/contact` Inquiry form with a reference ID on submit
- `/admin` CEO Console (requires `ADMIN_ACCESS_KEY`)
- `/privacy`, `/terms`

## Deployment

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add the environment variables above in Vercel project settings.
4. Deploy.

## Notes

- The Scope Estimator gives an indicative timeline only. It is not a quotation.
- Case studies are representative summaries.