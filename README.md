# sajanyanandakumar.online

Personal website of Sajanya Nandakumar: home page, case studies, blog, contact form and a private message inbox.
Built with Next.js, TypeScript and Postgres.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer. In the VS Code terminal:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works without any keys. The contact form needs the database or the email service below.

## Turn on the contact form

**Database (recommended).** Create a free Postgres database at [neon.tech](https://neon.tech), copy the connection string into `DATABASE_URL` in `.env.local`, then run:

```bash
npm run db:setup
npm run admin:create
```

The second command asks for an email and password and prints three lines. Paste them into `.env.local`. Messages then appear at `/admin`.

**Email alerts (optional).** Create a key at [resend.com](https://resend.com) and fill in `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`.

## Put it online

1. In VS Code, open Source Control and choose **Publish to GitHub**. `.env.local` is ignored, so your keys stay on your computer.
2. In [Vercel](https://vercel.com/new), import the repository.
3. Under Environment Variables, add the same names and values as in `.env.local`. Deploy.
4. Under Domains, add `sajanyanandakumar.online` and follow the DNS steps.

`NEXT_PUBLIC_` values are read while the site is built, so redeploy after changing one.

## Google

- **Analytics:** set `NEXT_PUBLIC_GA_ID`. It loads only for visitors who accept the cookie notice.
- **Search Console:** choose "URL prefix", then "HTML tag", and copy only the `content` value into `GOOGLE_SITE_VERIFICATION`. After it is verified, submit `sitemap.xml`.

## Where to change things

| What | File |
| --- | --- |
| Contact details, reply time, keywords | `data/site.ts` |
| Experience, skills, tools, numbers | `data/experience.ts` |
| Case studies | `data/projects.ts` |
| Questions and answers | `data/faqs.ts` |
| Blog posts | `data/posts.ts` |
| Colours and fonts | `app/globals.css` |
| CV | `public/Sajanya_Nandakumar_CV.pdf` |

A new case study or post also needs a 1200 x 630 preview image in `public/og/projects` or `public/og/blog`, named after its `slug`.

## Security

- Keys are only read on the server, from environment variables.
- `/admin` is checked in `proxy.ts`, on the page, and in every admin API route.
- Passwords are stored as salted scrypt hashes. The session cookie is signed, HTTP-only and lasts 8 hours.
- Forms are validated on the server, accept requests only from this website, and are rate limited.
- Database queries are parameterised and the tables have row level security.
- Security headers are in `next.config.ts` and the Content-Security-Policy is in `proxy.ts`.

If a key is ever exposed, replace it at the provider and in Vercel. To sign out every admin session, change `SESSION_SECRET`.

Before each release:

```bash
npm run lint && npm run typecheck && npm audit && npm run build
```
