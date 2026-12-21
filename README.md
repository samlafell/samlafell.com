# samlafell.com

Personal site for Sam LaFell: a quiet, single-column résumé page with light and dark themes.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Plain CSS (`src/app/globals.css`) with system fonts; no UI libraries
- Deployed on Cloudflare Pages (`npm run pages:build`)

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things live

```
src/
├── app/
│   ├── layout.tsx       # Metadata and the no-flash theme script
│   ├── page.tsx         # The page: hero, strengths, experience, certifications,
│   │                    # writing, projects, education, contact
│   └── globals.css      # Theme tokens and all styles
├── components/
│   ├── Entry.tsx        # Shared row: title · subtitle, dates/link, one line of text
│   └── ThemeToggle.tsx  # Light/dark switch (the only client component)
├── data/
│   └── content.ts       # All site text. Edit this.
└── lib/
    ├── feed.ts          # Pulls the latest posts from blog.samlafell.com/feed at build time
    ├── theme.ts         # Inline script that applies the saved/system theme before paint
    ├── types.ts
    └── utils.ts         # Date formatting
public/
└── resume.pdf           # Public résumé (no phone number)
```

## Updating content

- **Text, jobs, certifications, projects**: `src/data/content.ts`. Each job has a one-line `summary` (shown) and the full résumé `achievements` (kept for reference).
- **Blog posts** update on every build from the RSS feed. `articles` in `content.ts` is the fallback if the feed is unreachable.
- **Résumé**: replace `public/resume.pdf`. Remove the phone number first.
- **Years of experience** appear in the `lede` in `content.ts`.
