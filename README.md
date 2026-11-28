# UNDERRATED — A Community of Words

A social platform for poetry. Poems can be read, heard, watched, discussed and remembered, built to give overlooked poets an audience.

## Product decisions
- **Registration:** everyone starts as audience; one click to become a poet.
- **Visibility:** anyone can read; likes, comments, follows and bookmarks need an account.
- **Identity:** calm and literary for reading, lightweight social around it.
- **Phase 1 media:** text, image, audio. Video arrives in Phase 2.

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Supabase · Vercel

## Run locally
```bash
npm install
cp .env.example .env.local   # add your Supabase keys (Stage 3 onward)
npm run dev
```

## Progress
See [docs/BUILD_LOG.md](docs/BUILD_LOG.md).
