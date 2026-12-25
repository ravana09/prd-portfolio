# Pradeep S, portfolio

React 19 + Vite. Every page is built into a finished HTML file, so visitors see it before any JavaScript runs.

## Run it

You need Node.js 20.19 or newer.

```
npm install
npm run dev
```

Open the address it prints. To see the real, fast version:

```
npm run build
npm run preview
```

## Turn on the contact form

Messages are sent through Gmail to your own inbox. Pressing Reply answers the visitor.

1. Turn on 2-Step Verification in your Google account.
2. Create an App Password at https://myaccount.google.com/apppasswords (16 letters).
3. Copy `.env.example` to a new file called `.env`.
4. Fill in `SMTP_USER` (your Gmail address) and `SMTP_PASS` (the App Password).
5. Restart `npm run dev`, open the site and send yourself a message. Check Spam the first time.

Never commit `.env` or share the App Password. `.gitignore` already keeps it out of Git.

## Put it online (Vercel)

1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New, Project, and pick the repository. The settings come from `vercel.json`.
3. Under Environment Variables add `SMTP_USER` and `SMTP_PASS`.
4. Press Deploy, then send a test message from the live site.
5. With your own domain, also add `SITE_URL` (for example `https://pradeep.dev`) and redeploy.

Another host works too, but `/api/contact` needs a Node.js server or function there.

## Get found on Google

1. Add the site at https://search.google.com/search-console
2. Submit `https://your-domain/sitemap.xml`
3. Put the link on LinkedIn, GitHub and your resume.

## Change things

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub link, intro, websites | `src/data/site.js` |
| Projects and case studies | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Jobs, certificates | `src/data/career.js` |
| Resume page | `src/data/resume.js` |
| Resume download | replace `public/Pradeep-S-Resume.pdf` |
| Photos | `public/images` (keep the same names and sizes) |
| Colours, spacing, animation | `src/styles/index.css` |

## How it is put together

```
api/contact.js         address for the form on Vercel
server/contact.js      checks the message, blocks spam, sends the email
server/vitePlugin.js   the same address for local use
scripts/prerender.js   writes one HTML file per page, sitemap.xml and robots.txt
src/pages              Home, Projects, CaseStudy, Resume, NotFound
src/components         the sections and small parts
src/hooks, src/lib     scroll, reveal, SEO, portrait and drawings
tests                  tests for the contact form
```

Other commands: `npm test` checks the contact form code, `npm run format` tidies the code.

The message limit (5 in 10 minutes per visitor) is kept in memory, so it is a light brake, not full protection.
