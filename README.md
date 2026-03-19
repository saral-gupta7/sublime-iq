# Proximity AI

Proximity AI is a course generation app that turns a topic into a structured microcourse. A user signs in with Google, enters a topic, gets a 5-chapter outline, and can generate chapter lessons with matching YouTube references.

## What It Does

- Creates a 5-chapter course outline from a topic using Gemini.
- Generates chapter lessons as Markdown content with streaming responses.
- Adds relevant YouTube videos to support each chapter.
- Stores user courses and chapters in PostgreSQL with authenticated access.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- NextAuth v5 with Google OAuth
- Drizzle ORM + PostgreSQL
- Upstash Redis
- Gemini API
- Tailwind CSS

## Running Locally

1. Install dependencies:

```bash
pnpm install
```

2. Add these environment variables:

```env
DATABASE_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_GENERATIVE_AI_API_KEY=
YOUTUBE_API_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

3. Start the dev server:

```bash
pnpm dev
```

4. Open `http://localhost:3000`.

## Notes

- Course creation is limited to 5 courses per user per day.
- Course lists and course detail pages are cached in Redis.
- Protected routes redirect unauthenticated users to `/login`.
