# Turtles Web — Operational Rules & Publishing Guidelines

This repository contains the production static website for **Turtles Web** (`https://turtlesweb.com`).
The site has **no build tool, framework, or npm compile step**. It is hand-authored, zero-overhead static HTML, CSS, and JS ready for instant deployment to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any web server.

---

## Directory Architecture

```
/
├── index.html                           # Home page
├── 404.html                             # Custom 404 Error page
├── contact/index.html                   # Contact Us page
├── pricing/index.html                   # Pricing & Custom Quote page
├── blog/
│   ├── index.html                       # Blog Archive (Search & Filter Pills)
│   └── <post-slug>/index.html           # Published blog post
├── case-studies/
│   ├── index.html                       # Case Studies Archive (Bento Box)
│   └── <project-slug>/index.html        # Published case study
├── _templates/                          # REFERENCE-ONLY Master Templates (Excluded from search/sitemaps)
│   ├── blog-post-template.html
│   └── project-case-study-template.html
├── assets/
│   ├── css/                             # Modular CSS Architecture
│   │   ├── variables.css                # CSS Variables (Colors, Fonts, Breakpoints)
│   │   ├── base.css                     # Resets, Global Typography
│   │   ├── layout.css                   # Header, Navbar, Footer
│   │   ├── components.css               # Buttons, Badges, Cards, Accordions
│   │   ├── page-home.css                # Homepage specific styles
│   │   ├── page-blog.css                # Blog reading & archive styles
│   │   ├── page-project.css             # Case study & bento box styles
│   │   ├── page-contact.css             # Contact form styles
│   │   └── page-pricing.css             # Pricing slider & morph styles
│   ├── js/
│   │   ├── main.js                      # Global Navbar & smooth scrolling
│   │   ├── contact-form.js              # Anti-spam, client validation & fetch
│   │   └── blog-archive.js              # Filtering, search & category JS
│   └── images/                          # Image assets
├── api/
│   └── contact.js                       # Serverless proxy handler for Netlify / Vercel
├── functions/
│   └── api/
│       └── contact.js                   # Native Cloudflare Pages Function proxy for Discord webhook
├── _headers                             # Cloudflare Pages security headers & cache control
├── _redirects                           # Cloudflare Pages URL redirects & custom 404 routing
├── _routes.json                         # Cloudflare Pages routing map (routes /api/* to Functions)
├── wrangler.json                        # Cloudflare Wrangler CLI configuration
├── netlify.toml / vercel.json           # Hosting & security header configurations
├── package.json                         # Wrangler & npm script configuration
├── robots.txt                           # Web crawler instructions
├── sitemap-index.xml                    # Sitemap Index
├── sitemap-pages.xml                    # Core pages sitemap
├── sitemap-blog.xml                     # Blog posts sitemap
├── sitemap-projects.xml                 # Case studies sitemap
├── sitemap.xsl                          # Human-readable sitemap stylesheet
└── RULES.md                             # This rulebook
```

---

## 1. How to Publish a New Blog Post (Claude / Author Workflow)

When providing a new blog post in Markdown format (`.md` with front-matter):

1. **Create Post Directory**:
   - Derive a clean `lowercase-kebab-case` slug (e.g. `my-new-post-title`).
   - Create `/blog/my-new-post-title/index.html`.
2. **Copy Master Template**:
   - Copy `/_templates/blog-post-template.html` into `/blog/my-new-post-title/index.html`.
3. **Replace Placeholder Tokens**:
   - `{{SEO_TITLE}}` — `<Title> | Turtles Web`
   - `{{SEO_DESCRIPTION}}` — Meta description (< 160 characters)
   - `{{CANONICAL_URL}}` — `https://turtlesweb.com/blog/my-new-post-title/`
   - `{{OG_IMAGE}}` — Hero image URL
   - `{{TITLE}}` — Post H1 title
   - `{{DATE}}` — Publication date (e.g. `August 15, 2026`)
   - `{{AUTHOR}}` — Author name
   - `{{READ_TIME}}` — Estimated reading time
   - `{{CATEGORY}}` — Category pill
   - `{{COVER_IMAGE}}` — Cover image URL
   - `{{TOC_MARKUP}}` — Linked `<a href="#section-id">` Table of Contents links
   - `{{BODY}}` — HTML paragraphs, `<h2>`, `<h3>`, `blockquote`, `figure` elements
   - `{{TAGS_MARKUP}}` — Tag pills
   - `{{JSON_LD_SCHEMA}}` — `BlogPosting` JSON-LD schema block
4. **Update Blog Archive Page**:
   - Open `/blog/index.html` and `assets/js/blog-archive.js`.
   - Add the new post object to the `articles` array at the top (sorted newest first).
5. **Update Sitemap**:
   - Open `sitemap-blog.xml`.
   - Add a new `<url>` block with `<loc>https://turtlesweb.com/blog/my-new-post-title/</loc>` and current `<lastmod>YYYY-MM-DD</lastmod>`.

---

## 2. How to Add a New Project / Case Study

When adding a new project:

1. **Create Project Directory**:
   - Create `/case-studies/<project-slug>/index.html`.
2. **Copy Master Template**:
   - Copy `/_templates/project-case-study-template.html` into `/case-studies/<project-slug>/index.html`.
3. **Replace Placeholder Tokens**:
   - Fill in `{{TITLE}}`, `{{CLIENT}}`, `{{SERVICES}}`, `{{TIMELINE}}`, `{{LIVE_SITE_URL}}`, `{{HERO_IMAGE}}`, `{{CHALLENGE_BODY}}`, `{{GALLERY_MARKUP}}`, `{{SOLUTION_BODY}}`, `{{STAT_1_NUM}}`, `{{STAT_1_DESC}}`, etc.
   - Insert `CreativeWork` JSON-LD schema.
4. **Update Case Studies Archive Page**:
   - Open `/case-studies/index.html`.
   - Add a new `.project-bento` showcase box to `.showcase-container`.
5. **Update Sitemap**:
   - Open `sitemap-projects.xml`.
   - Add the new project URL entry to `<urlset>`.

---

## 3. Structural Change Propagation Rule (CRITICAL)

> **Hard Rule**: Never edit a single published blog post or case study in isolation if changing layout/structure.

If the layout or design of blog posts or case studies ever needs to change:
1. Update the master template first (`/_templates/blog-post-template.html` or `/_templates/project-case-study-template.html`).
2. Manually apply the identical structural modification across **every already-published page**:
   - All `/blog/*/index.html` files
   - All `/case-studies/*/index.html` files
3. Perform a visual diff across sample pages to confirm pixel-perfect consistency across all published posts.

---

## 4. Pre-Publishing SEO & Security Checklist

Before pushing changes to production:
- [ ] Title tag present and unique (`<title>... | Turtles Web</title>`)
- [ ] Meta description present (<160 chars)
- [ ] Canonical tag included (`<link rel="canonical" href="...">`)
- [ ] Open Graph & Twitter Cards present with absolute image URLs
- [ ] Exactly one `<h1>` per page
- [ ] All `<img>` tags have descriptive `alt` attributes
- [ ] JSON-LD schema markup valid
- [ ] Internal links use folder paths (no `.html` extensions in hrefs)
- [ ] Added to corresponding `sitemap-*.xml`
- [ ] `robots.txt` disallows `/_templates/`, `/api/`, and `/functions/`

---

## 5. Discord Webhook Setup & Environment Variables

The contact form posts to `/api/contact`.

To configure your Discord Webhook:
1. In your **Cloudflare Pages** Dashboard (or Netlify / Vercel):
   - Go to **Workers & Pages** -> Select your Project (`turtles-web`) -> **Settings** -> **Environment Variables**.
   - Add Variable: `DISCORD_WEBHOOK_URL`
   - Value: `https://discord.com/api/webhooks/YOUR_WEBHOOK_TOKEN`
2. **Do NOT** commit the webhook URL into client-side JS or public git repositories.

---

## 6. Cloudflare Pages Deployment & Local Development

This project is fully compatible with **Cloudflare Pages**:

### Option A: Cloudflare Pages Dashboard (Git Integration - Recommended)
1. Push this repository to GitHub/GitLab.
2. In Cloudflare Dashboard, go to **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**.
3. Select the repository.
4. Set Build Settings:
   - **Framework preset**: None
   - **Build command**: (Leave blank)
   - **Build output directory**: `.` (or `./`)
5. Add Environment Variable: `DISCORD_WEBHOOK_URL`.
6. Click **Save and Deploy**.

### Option B: Wrangler CLI (Direct Command Line Deploy)
- Run local preview with Pages Functions: `npm run dev` (or `npx wrangler pages dev .`)
- Deploy directly to Cloudflare Pages: `npm run deploy` (or `npx wrangler pages deploy .`)

